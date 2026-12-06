import { validateAIRequest } from "./validation.mjs";
import { generateMock } from "./providers/mock.mjs";

export async function generateAI(body) {
  const request = validateAIRequest(body);
  return generateMock(request);
}