import path from "path";
import fs from "fs";

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(import.meta.dir, "dist");
const INDEX_HTML = path.join(DIST_DIR, "index.html");

const SECURITY_HEADERS: Record<string, string> = {
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

const server = Bun.serve({
  hostname: "0.0.0.0",
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === "/health") {
      return Response.json({ status: "ok", service: "aurea-termal" });
    }

    // Prevent path traversal and serve existing static build assets
    const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    const candidate = path.join(DIST_DIR, safePath);

    if (
      candidate.startsWith(DIST_DIR) &&
      fs.existsSync(candidate) &&
      fs.statSync(candidate).isFile()
    ) {
      const file = Bun.file(candidate);
      const isHashedAsset = pathname.startsWith("/assets/");
      return new Response(file, {
        headers: {
          ...SECURITY_HEADERS,
          "Cache-Control": isHashedAsset
            ? "public, max-age=31536000, immutable"
            : "public, max-age=300",
        },
      });
    }

    // Clean URLs SPA fallback
    const htmlFile = Bun.file(INDEX_HTML);
    return new Response(htmlFile, {
      headers: {
        ...SECURITY_HEADERS,
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  },
});

console.log(`Aurea Termal & Spa running at http://0.0.0.0:${server.port}`);
