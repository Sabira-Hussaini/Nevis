import fs from "node:fs";
import ts from "typescript";
import assert from "node:assert/strict";

const source = fs.readFileSync(
  "src/features/ai/prompts.ts",
  "utf8"
);

const compiled = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext
  }
});

fs.writeFileSync(
  "server/ai/prompts.mjs",
  compiled.outputText,
  "utf8"
);

console.log("PASS: Server prompt engine created");

const { buildPrompt, SYSTEM_PROMPT } =
  await import("../server/ai/prompts.mjs");

const { validateAIRequest } =
  await import("../server/ai/validation.mjs");

for (const language of ["en", "prs", "ps", "fa"]) {
  const request = validateAIRequest({
    action: "grammar",
    text: "Sample text",
    language
  });

  const prompt = buildPrompt(request);

  assert.ok(prompt.includes("Sample text"));
  assert.ok(SYSTEM_PROMPT.length > 100);

  console.log(`PASS: Prompt language ${language}`);
}

const translation = buildPrompt(
  validateAIRequest({
    action: "translate",
    text: "Good morning",
    language: "en",
    targetLanguage: "prs"
  })
);

assert.ok(
  translation.includes("Afghan Dari Persian")
);

console.log("PASS: Translation prompt");

const providerSource = `
import { generateMock } from "./mock.mjs";

export async function generateWithProvider(request) {
  const provider = process.env.AI_PROVIDER || "mock";

  if (provider === "mock") {
    return generateMock(request);
  }

  throw new Error("AI provider is not configured.");
}
`;

fs.writeFileSync(
  "server/ai/providers/index.mjs",
  providerSource.trim() + "\n",
  "utf8"
);

const serviceSource = `
import { validateAIRequest } from "./validation.mjs";
import { generateWithProvider } from "./providers/index.mjs";

export async function generateAI(body) {
  const request = validateAIRequest(body);
  return generateWithProvider(request);
}
`;

fs.writeFileSync(
  "server/ai/service.mjs",
  serviceSource.trim() + "\n",
  "utf8"
);

const { generateAI } =
  await import("../server/ai/service.mjs");

process.env.AI_PROVIDER = "mock";

const result = await generateAI({
  action: "grammar",
  text: "I goes to university.",
  language: "en"
});

assert.equal(result.isMock, true);
assert.ok(result.text);

console.log("PASS: Provider integration");
console.log("NEVIS AI ARCHITECTURE READY");
