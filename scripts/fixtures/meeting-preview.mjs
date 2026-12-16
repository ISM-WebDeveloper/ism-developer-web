import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { addCivilDays, santiagoDate } from "../../reuniones/meeting-api.js";

const root = fileURLToPath(new URL("../..", import.meta.url));
const script = await readFile(new URL("./meeting-turnstile.js", import.meta.url));
export const edgePath = "/functions/v1/ism-meeting-public";

export function mockSlots(week, today = santiagoDate()) {
    const rows = [];
    for (const shift of [0, 2, 4]) {
        const date = addCivilDays(week, shift);
        if (date < today) continue;
        for (const hour of [14, 15, 16]) {
            const start = new Date(date + "T" + hour + ":00:00.000Z");
            if (start <= new Date() && today === santiagoDate()) continue;
            rows.push({ date, start: start.toISOString(), end: new Date(+start + 1_800_000).toISOString(), slot_ref: "a".repeat(64) });
        }
    }
    return rows;
}

export function demoMeeting() {
    const receipts = new Map();
    return async request => {
        if (request.method === "GET") {
            return Response.json({ slots: mockSlots(new URL(request.url).searchParams.get("week_start")) });
        }
        const { idempotency_key: key, turnstile_token: token, ...draft } = await request.json();
        const fingerprint = JSON.stringify(draft);
        const saved = receipts.get(key);
        if (saved && saved.fingerprint !== fingerprint) return Response.json({ error: "IDEMPOTENCY_CONFLICT" }, { status: 409 });
        if (saved) return Response.json({ request_id: saved.id, status: "received" }, { status: 200 });
        if (!token?.startsWith("fixture-ok-")) return Response.json({ error: "CHALLENGE_REQUIRED" }, { status: 403 });
        if (draft.privacy_version !== "local-m42-v1") return Response.json({ error: "PRIVACY_VERSION_CHANGED" }, { status: 409 });
        const id = randomUUID();
        receipts.set(key, { id, fingerprint });
        return Response.json({ request_id: id, status: "received" }, { status: 201 });
    };
}

export async function openFixture(frontendOrigin, handler, { ownCors = true } = {}) {
    const server = createServer(async (req, res) => {
        const url = new URL(req.url, "http://127.0.0.1");
        const origin = req.headers.origin;
        if (origin && origin !== frontendOrigin) return res.writeHead(403).end();
        if (req.method === "GET" && url.pathname === "/fixture-turnstile.js") {
            return res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" }).end(script);
        }
        if (url.pathname !== edgePath) return res.writeHead(404).end();
        if (ownCors && origin) {
            res.setHeader("access-control-allow-origin", frontendOrigin);
            res.setHeader("access-control-allow-methods", "GET, POST, OPTIONS");
            res.setHeader("access-control-allow-headers", "Content-Type");
            res.setHeader("access-control-expose-headers", "Retry-After");
        }
        if (ownCors && req.method === "OPTIONS") return res.writeHead(204).end();
        try {
            const chunks = [];
            let bytes = 0;
            for await (const chunk of req) {
                bytes += chunk.length;
                if (bytes > 4096) return res.writeHead(413).end();
                chunks.push(chunk);
            }
            const request = new Request("http://127.0.0.1:" + server.address().port + req.url, {
                method: req.method,
                headers: req.headers,
                body: chunks.length ? Buffer.concat(chunks) : undefined,
            });
            const response = await handler(request);
            if (!response) return res.destroy();
            res.writeHead(response.status, Object.fromEntries(response.headers));
            res.end(await response.text());
        } catch {
            res.writeHead(503, { "content-type": "application/json" }).end('{"error":"BOOKING_UNAVAILABLE"}');
        }
    });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    return {
        endpoint: "http://127.0.0.1:" + server.address().port + edgePath,
        close: () => { server.close(); server.closeAllConnections(); },
    };
}

export async function writePreviewConfig(directory, endpoint, options = {}) {
    const file = join(directory, "meeting-preview.json");
    await writeFile(file, JSON.stringify({
        endpoint, horizonDays: 21, siteKey: "only-local-turnstile-widget", demo: true,
        privacy: { version: "local-m42-v1", text: "Aviso de prueba. Usa datos ficticios para revisar el Wizard en este entorno local." },
        ...options,
    }));
    return file;
}

export async function startWeb(port, file, enabled = true) {
    const proc = spawn(process.execPath, ["server.mjs"], {
        cwd: root, env: { ...process.env, HOST: "127.0.0.1", PORT: String(port),
            NODE_ENV: "development", ISM_MEETING_PREVIEW: enabled ? "1" : "", ISM_MEETING_PREVIEW_CONFIG: file },
        stdio: ["ignore", "pipe", "pipe"],
    });
    const ready = new Promise((resolve, reject) => {
        proc.stdout.once("data", resolve);
        proc.once("error", reject);
        proc.once("exit", code => reject(new Error("Local server exited: " + code)));
    });
    try {
        await ready;
    } catch (error) {
        proc.kill();
        throw error;
    }
    return { origin: "http://127.0.0.1:" + port, close: () => proc.kill() };
}
