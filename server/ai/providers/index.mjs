import { generateMock } from "./mock.mjs";
import { generateOnline } from "./online.mjs";

export async function generateWithProvider(request) {
  const provider = process.env.AI_PROVIDER || "mock";

  if (provider === "mock") {
    return generateMock(request);
  }

  if (provider === "online") {
    return generateOnline(request);
  }

  throw new Error("AI provider is not configured.");
}