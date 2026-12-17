/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness installs a TypeScript require hook without adding a runtime dependency. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHmac } = require("node:crypto");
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

process.env.JOBBER_WEBHOOK_URL = "https://crm.example.test/website-lead";
process.env.WEBSITE_LEAD_WEBHOOK_SECRET = "test-only-secret";
const { POST } = require("../app/api/contact/route.ts");
const { SERVICE_OPTIONS } = require("../lib/contact-schema.ts");
const { landingServices } = require("../lib/landing-pages.ts");
function request(services) {
  const form = new FormData();
  for (const [key, value] of Object.entries({name: "Website QA", email: "qa@example.com", phone: "2025550147", address: "123 Test Street, Orlando FL 32804", message: "Pergola and outdoor kitchen project", smsConsent: "false"})) form.set(key, value);
  services.forEach(service => form.append("services", service));
  return new Request("https://www.firsthandlawns.com/api/contact", { method: "POST", body: form });
}
test("main quote form accepts published outdoor services and preserves the signed CRM selections", async () => {
  const originalFetch = global.fetch;
  const originalLog = console.log;
  console.log = () => {};
  let received;
  try {
    const services = landingServices("outdoor-living").map(s => s.title);
    services.forEach(service => assert(SERVICE_OPTIONS.includes(service)));
    assert.equal(new Set(SERVICE_OPTIONS).size, SERVICE_OPTIONS.length);
    global.fetch = async (url, init) => {
      assert.equal(url, "https://crm.example.test/website-lead");
      assert.equal(init.headers["X-Hub-Signature-256"], createHmac("sha256", "test-only-secret").update(init.body).digest("base64"));
      received = JSON.parse(init.body);
      return Response.json({ ok: true, jobber_request_id: "test-request" });
    };
    assert.equal((await POST(request(services))).status, 200);
    assert.deepEqual(received.services, services);
    assert.equal(received.sms_consent, false);
    global.fetch = () => { throw Error("invalid request must not reach CRM"); };
    assert.equal((await POST(request(["Unknown service"])) ).status, 400);
    assert.equal((await POST(request([]))).status, 400);
  } finally { global.fetch = originalFetch; console.log = originalLog; }
});
