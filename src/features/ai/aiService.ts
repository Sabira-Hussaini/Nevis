
import type {
  AIRequest,
  AIResponse,
} from "./types";

import {
  SYSTEM_PROMPT,
  buildPrompt,
} from "./prompts";

interface OllamaResponse {
  response?: string;
  done?: boolean;
  error?: string;
}

const MODEL = "qwen2.5:1.5b";

export async function generateAI(
  request: AIRequest
): Promise<AIResponse> {
  const text = request.text.trim();

  if (!text) {
    throw new Error(
      "ai.errors.empty"
    );
  }

  if (text.length > 12000) {
    throw new Error(
      "ai.errors.tooLong"
    );
  }

  if (
    request.action === "custom" &&
    !request.instruction?.trim()
  ) {
    throw new Error(
      "ai.errors.instruction"
    );
  }

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 180000);

  try {
    const response = await fetch(
      "/api/ai/generate",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        signal: controller.signal,

        body: JSON.stringify({
          model: MODEL,

          system: SYSTEM_PROMPT,

          prompt: buildPrompt({
            ...request,
            text,
          }),

          stream: false,

          keep_alive: "5m",

          options: {
            temperature: 0.2,
            top_p: 0.9,
            num_predict: 768,
            num_ctx: 4096,
          },
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(
          "ai.errors.model"
        );
      }

      if (
        response.status === 502 ||
        response.status === 503
      ) {
        throw new Error(
          "ai.errors.unavailable"
        );
      }

      throw new Error(
        "ai.errors.request"
      );
    }

    const data: OllamaResponse =
      await response.json();

    if (data.error) {
      throw new Error("ai.errors.request");
    }

    const result = data.response?.trim();

    if (!result) {
      throw new Error(
        "ai.errors.emptyResponse"
      );
    }

    return {
      text: result,
      isMock: false,
    };
    } catch (error) {
    if (
      error instanceof Error &&
      error.name === "AbortError"
    ) {
      throw new Error(
        "ai.errors.timeout",
        { cause: error }
      );
    }

    if (error instanceof TypeError) {
      throw new Error(
        "ai.errors.connection",
        { cause: error }
      );
    }

    if (error instanceof Error) {
      throw error;
    }

    throw new Error(
      "ai.errors.generic",
      { cause: error }
    );
  } finally {
    clearTimeout(timeout);
  }
}
