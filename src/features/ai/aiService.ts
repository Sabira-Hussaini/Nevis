import type { AIRequest, AIResponse } from "./types";
import { supabase } from "../../lib/supabase";

export async function generateAI(
  request: AIRequest
): Promise<AIResponse> {
  const text = request.text.trim();

  if (!text) {
    throw new Error("ai.errors.empty");
  }

  if (text.length > 12000) {
    throw new Error("ai.errors.tooLong");
  }

  if (
    request.action === "custom" &&
    !request.instruction?.trim()
  ) {
    throw new Error("ai.errors.instruction");
  }

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 60000);

  try {
    const { data: sessionData, error } = await supabase.auth.getSession();

    if (error || !sessionData.session?.access_token) {
      throw new Error("ai.errors.unauthorized");
    }

    const response = await fetch("/api/ai/generate", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionData.session.access_token}`,
      },

      signal: controller.signal,

      body: JSON.stringify({
        ...request,
        text,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("ai.errors.unauthorized");
      }

      if (response.status === 429) {
        throw new Error("ai.errors.rateLimit");
      }
      if ([502, 503, 504].includes(response.status)) {
        throw new Error("ai.errors.unavailable");
      }

      throw new Error("ai.errors.request");
    }

    const data = await response.json();

    if (
      typeof data.text !== "string" ||
      !data.text.trim()
    ) {
      throw new Error("ai.errors.emptyResponse");
    }

    if (typeof data.isMock !== "boolean") {
      throw new Error("ai.errors.request");
    }

    return {
      text: data.text.trim(),
      isMock: data.isMock,
    };

  } catch (error) {
    if (
      error instanceof Error &&
      error.name === "AbortError"
    ) {
      throw new Error("ai.errors.timeout", { cause: error });
    }

    if (error instanceof TypeError) {
      throw new Error("ai.errors.connection", { cause: error });
    }

    if (
      error instanceof Error &&
      error.message.startsWith("ai.errors.")
    ) {
      throw error;
    }

    throw new Error("ai.errors.generic", { cause: error });

  } finally {
    clearTimeout(timeout);
  }
}