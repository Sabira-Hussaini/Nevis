import { validateAIRequest } from "./validation.mjs";
import { generateWithProvider } from "./providers/index.mjs";

export async function generateAI(body) {
  const request = validateAIRequest(body);
  return generateWithProvider(request);
}
