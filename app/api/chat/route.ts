import Anthropic from "@anthropic-ai/sdk";
import { NextResponse, type NextRequest } from "next/server";

import { chatRequestSchema } from "@/lib/chat-schema";
import { chatFallbackReply } from "@/lib/chat-fallback";
import { CHAT_SYSTEM_PROMPT } from "@/lib/chat-system-prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// claude-haiku-4-5 is the cost-optimized tier in the Claude 4.x family;
// plenty of headroom for an FAQ + lead-routing bot.
const MODEL = "claude-haiku-4-5";
const MAX_TOKENS = 512;

// In-memory IP-keyed sliding window. Lost on cold start, which is fine —
// Vercel rotates serverless instances often enough that an attacker would
// have to coordinate per-instance to abuse this. Real abuse would still
// be capped by Anthropic's per-key rate limit upstream.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const ipHits = new Map<string, number[]>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) return false;
  hits.push(now);
  ipHits.set(ip, hits);
  // Sweep old entries occasionally so the Map doesn't grow unbounded.
  if (ipHits.size > 5000) {
    for (const [k, v] of ipHits) {
      if (v.every((t) => now - t > RATE_LIMIT_WINDOW_MS)) ipHits.delete(k);
    }
  }
  return true;
}

function getIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

let providerRetryAfter = 0;

export async function POST(request: NextRequest): Promise<Response> {
  const ip = getIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 422 });
  }

  const question = parsed.data.messages.findLast((m) => m.role === "user")?.content;
  if (!question) return NextResponse.json({ error: "invalid_input" }, { status: 422 });

  let answer = chatFallbackReply(question);
  if (process.env.ANTHROPIC_API_KEY && Date.now() >= providerRetryAfter) {
    try {
      // Resolve upstream before sending headers so billing failures and timeouts
      // can return a useful published-information answer, never a broken stream.
      const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, timeout: 12_000, maxRetries: 0 });
      const result = await client.messages.create({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: [{ type: "text", text: CHAT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
        messages: parsed.data.messages,
      });
      const text = result.content.filter((block) => block.type === "text").map((block) => block.text).join("").trim();
      if (text) answer = text;
    } catch (error) {
      providerRetryAfter = Date.now() + 60_000;
      console.warn("[chat] provider unavailable; using published FAQ fallback", { status: error instanceof Anthropic.APIError ? error.status : "network" });
    }
  }
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: answer })}\n\n`));
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
