// Only loaded in the test server child process. No external network calls.
import assert from "node:assert/strict";
assert.equal(process.env.OPENAI_API_KEY, "local-fixture");
const original = globalThis.fetch;
globalThis.fetch = async (resource, options) => {
  const url = new URL(resource.url ?? resource);
  if (url.hostname === "127.0.0.1" || url.hostname === "localhost")
    return original(resource, options);
  assert.equal(url.href, "https://api.openai.com/v1/responses");
  const body = JSON.parse(options.body);
  assert.equal(body.model, "local-fixture");
  assert.equal(body.store, false);
  assert.equal(body.text.format.strict, true);
  const input = JSON.parse(body.input);
  assert.equal(input.focus.length, 4);
  assert.ok(input.answer.includes("sign-up list"));
  const text = JSON.stringify({
    competency: "ownership",
    rating: 3,
    quote: "I checked our sign-up list",
    rationale: "You describe your own action.",
    nextStep: "Give the reason for that check.",
    followUp: "What did you check first?",
  });
  return Response.json({
    output: [{ type: "message", content: [{ type: "output_text", text }] }],
    usage: { total_tokens: 125 },
  });
};
