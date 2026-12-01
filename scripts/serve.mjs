import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../dist");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2"
};

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const relative = pathname === "/"
    ? "/index.html"
    : (pathname === "/preview" || pathname === "/preview/")
      ? "/preview.html"
      : pathname;
  const requested = path.resolve(root, `.${relative}`);

  if (!requested.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403).end();
    return;
  }

  fs.stat(requested, (error, stat) => {
    const file = error || !stat.isFile() ? path.join(root, "index.html") : requested;
    const fileStat = fs.statSync(file);
    response.writeHead(200, {
      "Content-Type": types[path.extname(file)] || "application/octet-stream",
      "Content-Length": fileStat.size,
      "Cache-Control": "no-cache"
    });
    fs.createReadStream(file).pipe(response);
  });
});

server.listen(Number(process.env.PORT || 4181), "127.0.0.1", () => {
  console.log(`Local: http://127.0.0.1:${server.address().port}`);
});
