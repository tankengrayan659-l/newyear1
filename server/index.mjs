import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { createWishApiHandler } from "./wishes.mjs";

const distDirectory = path.resolve(process.cwd(), "dist");
const api = createWishApiHandler();
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".svg": "image/svg+xml",
};

const server = createServer(async (request, response) => {
  await api(request, response, async () => {
    const url = new URL(request.url, "http://localhost");
    let filePath = path.resolve(distDirectory, `.${decodeURIComponent(url.pathname)}`);
    if (!filePath.startsWith(`${distDirectory}${path.sep}`)) {
      response.statusCode = 403;
      response.end("Forbidden");
      return;
    }

    try {
      const fileStats = await stat(filePath);
      if (fileStats.isDirectory()) filePath = path.join(filePath, "index.html");
      response.setHeader("Content-Type", mimeTypes[path.extname(filePath)] || "application/octet-stream");
      createReadStream(filePath).pipe(response);
    } catch {
      response.setHeader("Content-Type", "text/html; charset=utf-8");
      createReadStream(path.join(distDirectory, "index.html")).pipe(response);
    }
  });
});

server.listen(Number(process.env.PORT) || 3000, "0.0.0.0", () => {
  console.log(`GrandWish listening on port ${process.env.PORT || 3000}`);
});
