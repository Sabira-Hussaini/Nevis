import { generateMock } from "./mock.mjs";

export async function generateWithProvider(request) {
  const provider = process.env.AI_PROVIDER || "mock";

  if (provider === "mock") {
    return generateMock(request);
  }

  throw new Error("AI provider is not configured.");
}
