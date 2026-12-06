
import { useRef, useState } from "react";

import { generateAI } from "./aiService";

import type {
  AIRequest,
  AIResponse,
  AIStatus,
} from "./types";

export function useAI() {
  const [status, setStatus] = useState<AIStatus>("idle");
  const [result, setResult] = useState<AIResponse | null>(null);
  const [error, setError] = useState("");

  const requestId = useRef(0);

  async function generate(request: AIRequest) {
    const currentId = ++requestId.current;

    setStatus("loading");
    setResult(null);
    setError("");

    try {
      const response = await generateAI(request);

      if (currentId !== requestId.current) return;

      setResult(response);
      setStatus("success");
    } catch (error) {
      if (currentId !== requestId.current) return;

      setError(
        error instanceof Error
          ? (
              error.message.startsWith("ai.errors.")
                ? error.message
                : "ai.errors.generic"
            )
          : "ai.errors.generic"
      );

      setStatus("error");
    }
  }

  function reset() {
    requestId.current += 1;

    setStatus("idle");
    setResult(null);
    setError("");
  }

  return {
    status,
    result,
    error,
    generate,
    reset,
  };
}
