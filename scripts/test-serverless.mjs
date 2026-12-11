import generate from "../api/ai/generate.mjs";
import health from "../api/health.mjs";

let passed = 0;

async function test(name, handler, request, expected) {
  const response = {
    statusCode: 200,
    body: null,

    setHeader() {},

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(body) {
      this.body = body;
      return this;
    }
  };

  try {
    await handler(request, response);

    if (response.statusCode !== expected) {
      throw new Error(
        `Expected ${expected}, received ${response.statusCode}`
      );
    }

    passed++;
    console.log(`PASS ${name}`);
  } catch (error) {
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

console.log("\nNEVIS SERVERLESS API TEST\n");

await test("Health endpoint", health, {
  method: "GET",
  headers: {}
}, 200);

await test("Invalid method", generate, {
  method: "GET",
  headers: {}
}, 405);

await test("Invalid content type", generate, {
  method: "POST",
  headers: {}
}, 415);

await test("Missing token", generate, {
  method: "POST",
  headers: {
    "content-type": "application/json"
  },
  body: {}
}, 401);

await test("Invalid token", generate, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    authorization: "Bearer invalid-token"
  },
  body: {}
}, 401);

console.log(`\nResult: ${passed}/5 passed`);

if (passed !== 5) {
  process.exitCode = 1;
}
