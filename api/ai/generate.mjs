import { checkPersistentRateLimit } from "../../server/ai/rateLimit.mjs";
import { generateAI } from "../../server/ai/service.mjs";
import { authenticate } from "../../server/ai/security.mjs";

const MAX_BODY_SIZE = 128 * 1024;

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

  let body;

  try {
    body = typeof req.body === "string"
      ? JSON.parse(req.body)
      : req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        error: "Invalid request."
      });
    }

    if (Buffer.byteLength(JSON.stringify(body), "utf8") > MAX_BODY_SIZE) {
      return res.status(413).json({
        error: "Request too large."
      });
    }
  } catch {
    return res.status(400).json({
      error: "Invalid JSON."
    });
  }

  let allowed;

  try {
    allowed = await checkPersistentRateLimit(req);
  } catch {
    return res.status(503).json({
      error: "Rate limit service unavailable."
    });
  }

  if (!allowed) {
    return res.status(429).json({
      error: "Too many requests."
    });
  }

  try {
    const result = await generateAI(body);
    return res.status(200).json(result);
  } catch {
    return res.status(400).json({
      error: "Invalid request."
    });
  }
}
