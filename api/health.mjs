export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      error: "Method not allowed."
    });
  }

  const provider = process.env.AI_PROVIDER || "mock";

  let configured = false;

  if (provider === "online") {
    try {
      configured = Boolean(
        process.env.AI_API_KEY &&
        process.env.AI_MODEL &&
        new URL(process.env.AI_BASE_URL).protocol === "https:"
      );
    } catch {
      configured = false;
    }
  }

  return res.status(200).json({
    status: "ok",
    service: "Nevis AI Backend",
    provider,
    generationEnabled: provider === "mock" || configured,
    demoMode: provider === "mock",
    onlineConfigured: configured
  });
}