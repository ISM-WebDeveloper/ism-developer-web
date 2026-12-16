import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const port = Number.parseInt(process.env.PORT || "4173", 10);
const host = process.env.HOST || "127.0.0.1";
const meetingPreview = process.env.NODE_ENV !== "production" && host === "127.0.0.1"
    && process.env.ISM_MEETING_PREVIEW === "1";
const meetingSetupPath = process.env.ISM_MEETING_PREVIEW_CONFIG;
const meetingFolder = resolve(root, "reuniones") + sep;
const filesystemCase = path => process.platform === "win32" ? path.toLowerCase() : path;

const mimeTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".webp": "image/webp",
    ".xml": "application/xml; charset=utf-8"
};

function resolveRequestPath(requestUrl = "/") {
    let pathname;
    try {
        pathname = decodeURIComponent(new URL(requestUrl, `http://${host}:${port}`).pathname);
    } catch {
        return null;
    }

    const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    const absolutePath = resolve(root, relativePath);
    const normalizedRoot = root.endsWith(sep) ? root : `${root}${sep}`;

    if (absolutePath !== root && !absolutePath.startsWith(normalizedRoot)) return null;
    if (existsSync(absolutePath) && statSync(absolutePath).isDirectory()) {
        return resolve(absolutePath, "index.html");
    }
    return absolutePath;
}

const server = createServer((request, response) => {
    const filePath = resolveRequestPath(request.url);

    if (!filePath) {
        response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Solicitud no válida.");
        return;
    }

    if (filesystemCase(filePath).startsWith(filesystemCase(meetingFolder))) {
        if (!meetingPreview || !["GET", "HEAD"].includes(request.method)) {
            response.writeHead(404).end();
            return;
        }
        if (filePath === resolve(root, "reuniones/config.json")) {
            // Project only the public contract. Read on request to reflect changes to the test notice.
            let config = { enabled: false };
            try {
                const value = JSON.parse(readFileSync(meetingSetupPath, "utf8"));
                const { endpoint, horizonDays, siteKey, privacy, demo } = value;
                if (/^http:\/\/127\.0\.0\.1:[0-9]{1,5}\/functions\/v1\/ism-meeting-public$/.test(endpoint)
                    && new URL(endpoint).port
                    && Number.isInteger(horizonDays) && horizonDays >= 1 && horizonDays <= 90
                    && typeof siteKey === "string" && /^[\w-]{1,128}$/.test(siteKey)
                    && typeof privacy?.version === "string" && /^[A-Za-z0-9][\w.-]{0,39}$/.test(privacy.version)
                    && typeof privacy.text === "string" && privacy.text.trim() && privacy.text.length <= 8000) {
                    config = {
                        enabled: true, endpoint, horizonDays, siteKey, demo: demo === true,
                        privacy: { version: privacy.version, text: privacy.text }
                    };
                }
            } catch {
                // A missing or invalid local configuration leaves scheduling unavailable.
            }
            response.writeHead(200, { "Cache-Control": "no-store", "Content-Type": mimeTypes[".json"] });
            response.end(request.method === "HEAD" ? undefined : JSON.stringify(config));
            return;
        }
    }

    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Recurso no encontrado.");
        return;
    }

    const extension = extname(filePath).toLowerCase();
    const isVersionableAsset = filePath.includes(`${sep}assets${sep}`);
    const cacheControl = isVersionableAsset
        ? "public, max-age=604800, stale-while-revalidate=86400"
        : extension === ".html"
            ? "no-cache"
            : "public, max-age=3600";

    response.writeHead(200, {
        "Cache-Control": cacheControl,
        "Content-Type": mimeTypes[extension] || "application/octet-stream",
        "X-Content-Type-Options": "nosniff"
    });

    if (request.method === "HEAD") {
        response.end();
        return;
    }

    if (meetingPreview && filePath === resolve(root, "index.html")) {
        response.end(readFileSync(filePath, "utf8").replace("<!-- ism-meeting-preview -->",
            '<a class="btn-secondary btn-small" href="/reuniones/">Agendar reunión</a>'));
        return;
    }

    createReadStream(filePath).pipe(response);
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error(`El puerto ${port} ya está en uso. Ejecuta el servidor con otro puerto, por ejemplo: $env:PORT=4174; npm.cmd run dev`);
        process.exitCode = 1;
        return;
    }

    console.error("No fue posible iniciar el servidor local:", error.message);
    process.exitCode = 1;
});

server.listen(port, host, () => {
    console.log(`ISM Developer disponible en http://${host}:${port}`);
});

function shutdown() {
    server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
