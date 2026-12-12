import { SYSTEM_PROMPT, buildPrompt } from "../prompts.mjs";

export async function generateOnline(request) {
  const endpoint = process.env.AI_BASE_URL;
  const apiKey = process.env.AI_API_KEY;
  const model = process.env.AI_MODEL;

  if (!endpoint || !apiKey || !model) {
    throw new Error("AI configuration is incomplete.");
  }

  const url = new URL(endpoint);

  if (url.protocol !== "https:") {
    throw new Error("Secure AI endpoint required.");
  }

  const response = await fetch(
    `${endpoint.replace(/\/+$/, "")}/chat/completions`,
    {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT
          },
          {
            role: "user",
            content: buildPrompt(request)
          }
        ],
        temperature: 0.2,
        max_tokens: 2048,
        stream: false
      })
    }
  );

  if (!response.ok) {
    throw new Error("AI provider unavailable.");
  }

  const data = await response.json();
  const choice = data.choices?.[0];
  const text = choice?.message?.content;

  if (
    typeof text !== "string" ||
    !text.trim() ||
    choice.finish_reason === "length"
  ) {
    throw new Error("Invalid AI response.");
  }

  return {
    text: text.trim(),
    isMock: false
  };
}