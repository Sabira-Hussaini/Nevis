const url = "http://127.0.0.1:3001";

const tests = [
  ["Health endpoint", "/api/health", {}, 200],

  ["Missing token", "/api/ai/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: "{}"
  }, 401],

  ["Invalid token", "/api/ai/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer invalid-token"
    },
    body: "{}"
  }, 401],

  ["Unknown endpoint", "/api/unknown", {}, 404]
];

let passed = 0;

console.log("\nNEVIS SECURITY TEST\n");

for (const [name, path, options, expected] of tests) {
  try {
    const res = await fetch(url + path, {
      ...options,
      signal: AbortSignal.timeout(15000)
    });

    const success = res.status === expected;

    if (success) passed++;

    console.log(
      success ? "PASS" : "FAIL",
      name,
      res.status
    );
  } catch (error) {
    console.log("FAIL", name, error.message);
  }
}

console.log(`\nResult: ${passed}/${tests.length} passed`);

process.exitCode = passed === tests.length ? 0 : 1;
