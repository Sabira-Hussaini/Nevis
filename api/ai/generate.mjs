import { checkPersistentRateLimit } from "../../server/ai/rateLimit.mjs";
import { validateAIRequest } from "../../server/ai/validation.mjs";
import { generateWithProvider } from "../../server/ai/providers/index.mjs";
import { authenticate } from "../../server/ai/security.mjs";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      error: "Method not allowed."
    });
  }

  if (!req.headers["content-type"]?.startsWith("application/json")) {
    return res.status(415).json({
      error: "JSON required."
    });
  }

  let user;

  try {
    user = await authenticate(req);
  } catch {
    return res.status(503).json({
      error: "Authentication unavailable."
    });
  }

  if (!user) {
    return res.status(401).json({
      error: "Authentication required."
    });
  }

  let request;

  try {
    const body = typeof req.body === "string"
      ? JSON.parse(req.body)
      : req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        error: "Invalid request."
      });
    }

    if (Buffer.byteLength(JSON.stringify(body), "utf8") > 131072) {
      return res.status(413).json({
        error: "Request too large."
      });
    }

    request = validateAIRequest(body);
  } catch {
    return res.status(400).json({
      error: "Invalid request."
    });
  }

  try {
    const allowed = await checkPersistentRateLimit(req);

    if (!allowed) {
      return res.status(429).json({
        error: "Too many requests."
      });
    }
  } catch {
    return res.status(503).json({
      error: "Rate limit service unavailable."
    });
  }

  try {
    const result = await generateWithProvider(request);
    return res.status(200).json(result);
  } catch {
    return res.status(502).json({
      error: "AI provider unavailable."
    });
  }
}