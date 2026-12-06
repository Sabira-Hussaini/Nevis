const actions = new Set([
  "grammar", "improve", "rewrite",
  "summarize", "expand", "continue",
  "tone", "translate", "custom"
]);

const languages = new Set(["en", "fa", "prs", "ps"]);

const tones = new Set([
  "professional", "friendly",
  "academic", "formal", "simple"
]);

export function validateAIRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Invalid request.");
  }

  if (!actions.has(body.action)) {
    throw new Error("Invalid action.");
  }

  if (!languages.has(body.language)) {
    throw new Error("Invalid language.");
  }

  if (typeof body.text !== "string" || !body.text.trim()) {
    throw new Error("Text is required.");
  }

  if (body.text.length > 12000) {
    throw new Error("Text is too long.");
  }

  if (body.targetLanguage !== undefined &&
      !languages.has(body.targetLanguage)) {
    throw new Error("Invalid target language.");
  }

  if (body.tone !== undefined && !tones.has(body.tone)) {
    throw new Error("Invalid tone.");
  }

  if (body.instruction !== undefined &&
      (typeof body.instruction !== "string" ||
       body.instruction.length > 1000)) {
    throw new Error("Invalid instruction.");
  }

  if (body.action === "custom" && !body.instruction?.trim()) {
    throw new Error("Instruction is required.");
  }

  return {
    action: body.action,
    text: body.text.trim(),
    language: body.language,
    targetLanguage: body.targetLanguage ?? "en",
    tone: body.tone ?? "professional",
    instruction: body.instruction?.trim()
  };
}