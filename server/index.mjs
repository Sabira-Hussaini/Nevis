import { createServer } from "node:http";
import { generateAI } from "./ai/service.mjs";
import { authenticate, checkRateLimit } from "./ai/security.mjs";

const PORT = 3001;
const MAX_BODY_SIZE = 128 * 1024;

function sendJSON(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });

  res.end(JSON.stringify(data));
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url?.split("?")[0] === "/api/health") {
    return sendJSON(res, 200, {
      status: "ok",
      service: "Nevis AI Backend",
      provider: "mock"
    });
  }

  if (req.method !== "POST" ||
      req.url?.split("?")[0] !== "/api/ai/generate") {
    return sendJSON(res, 404, {
      error: "Endpoint not found."
    });
  }

  if (!req.headers["content-type"]?.startsWith("application/json")) {
    return sendJSON(res, 415, {
      error: "JSON required."
    });
  }

  try {
    let user;

    try {
      user = await authenticate(req);
    } catch {
      return sendJSON(res, 503, {
        error: "Authentication unavailable."
      });
    }

    if (!user) {
      return sendJSON(res, 401, {
        error: "Authentication required."
      });
    }

    if (!checkRateLimit(user.id)) {
      return sendJSON(res, 429, {
        error: "Too many requests."
      });
    }

    const chunks = [];
    let size = 0;

    for await (const chunk of req) {
      size += chunk.length;

      if (size > MAX_BODY_SIZE) {
        sendJSON(res, 413, {
          error: "Request too large."
        });
        return;
      }

      chunks.push(chunk);
    }

    const body = JSON.parse(
      Buffer.concat(chunks).toString("utf8")
    );

    const result = await generateAI(body);

    return sendJSON(res, 200, result);
  } catch {
    if (!res.headersSent && !res.destroyed) {
      return sendJSON(res, 400, {
        error: "Invalid request."
      });
    }
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("================================");
  console.log("NEVIS AI BACKEND");
  console.log("http://127.0.0.1:3001");
  console.log("Provider: Mock AI");
  console.log("================================");
});