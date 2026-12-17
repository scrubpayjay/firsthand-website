/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness installs a TypeScript require hook without adding a runtime dependency. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
require.extensions[".ts"] = (module, filename) => {
  const source = ts
    .transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    })
    .outputText.replace(
      /require\("@\/([^\"]+)"\)/g,
      (_, p) => `require(${JSON.stringify(path.join(root, p))})`,
    );
  module._compile(source, filename);
};
const { POST } = require("../app/api/chat/route.ts");
const { chatFallbackReply } = require("../lib/chat-fallback.ts");
let ip = 1;
function request(messages, address = `192.0.2.${ip++}`) {
  return new Request("https://firsthandlawns.com/api/chat", { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": address }, body: JSON.stringify({ messages }) });
}
const question = (content) => [{ role: "user", content }];
test("chat retains valid answers through provider failures and missing configuration", async () => {
  const originalFetch = global.fetch;
  const originalKey = process.env.ANTHROPIC_API_KEY;
  try {
    process.env.ANTHROPIC_API_KEY = "test-only-key";
    global.fetch = async () => new Response(JSON.stringify({ id: "msg_test", type: "message", role: "assistant", model: "claude-haiku-4-5", content: [{ type: "text", text: "We can help plan your backyard." }], stop_reason: "end_turn", stop_sequence: null, usage: { input_tokens: 10, output_tokens: 10 } }), { headers: { "content-type": "application/json" } });
    let response = await POST(request(question("Can you help with my backyard?")));
    assert.match(await response.text(), /We can help plan your backyard/);
    let calls = 0;
    global.fetch = async () => { calls++; return new Response(JSON.stringify({ type: "error", error: { type: "invalid_request_error", message: "Credit balance too low" } }), { status: 400, headers: { "content-type": "application/json" } }); };
    response = await POST(request(question("How much does sod installation cost?")));
    assert.equal(response.status, 200);
    const fallback = await response.text();
    assert.match(fallback, /Pricing depends/);
    assert.match(fallback, /data: \[DONE\]/);
    assert.doesNotMatch(fallback, /stream_error|thinking|Credit balance/);
    response = await POST(request(question("Do you install turf?")));
    assert.match(await response.text(), /artificial turf installation/);
    assert.equal(calls, 1, "cooldown avoids repeatedly hitting failed provider");
    delete process.env.ANTHROPIC_API_KEY;
    response = await POST(request(question("Hello")));
    assert.match(await response.text(), /published service information/);
    assert.equal((await POST(request([{ role: "assistant", content: "hello" }]))).status, 422);
    assert.equal((await POST(request([]))).status, 422);
    const address = "198.51.100.99";
    for (let i = 0; i < 10; i++) assert.equal((await POST(request(question("Hi"), address))).status, 200);
    assert.equal((await POST(request(question("Hi"), address))).status, 429);
  } finally {
    global.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.ANTHROPIC_API_KEY;
    else process.env.ANTHROPIC_API_KEY = originalKey;
  }
});
test("published replies preserve scope and avoid invented pricing or bookings", () => {
  assert.match(chatFallbackReply("Do you build outdoor kitchens?"), /Yes\. Firsthand offers/);
  assert.match(chatFallbackReply("Can I schedule tomorrow?"), /does not book/);
  assert.match(chatFallbackReply("Does turf get hot?"), /hotter than natural grass/);
  assert.match(chatFallbackReply("Is turf good for dogs?"), /Proper drainage/);
  assert.match(chatFallbackReply("Do you serve Miami?"), /confirm availability/);
  assert.doesNotMatch(chatFallbackReply("What does turf cost?"), /\$\d/);
});
