const zone = "America/Santiago";
const civilFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" });
const timeFormatter = new Intl.DateTimeFormat("es-CL", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const offsetFormatter = new Intl.DateTimeFormat("es-CL", { timeZone: zone, timeZoneName: "shortOffset" });
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const instantPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const endpointPattern = /^http:\/\/127\.0\.0\.1:\d{1,5}\/functions\/v1\/ism-meeting-public$/;

export function santiagoDate(now = new Date()) {
    const parts = civilFormatter.formatToParts(now);
    const part = name => parts.find(entry => entry.type === name).value;
    return [part("year"), part("month"), part("day")].join("-");
}

function civilInstant(date) {
    return new Date(date + "T12:00:00Z");
}

export function addCivilDays(date, days) {
    const result = civilInstant(date);
    result.setUTCDate(result.getUTCDate() + days);
    return result.toISOString().slice(0, 10);
}

export function monday(date) {
    return addCivilDays(date, -((civilInstant(date).getUTCDay() + 6) % 7));
}

export function civilLabel(date, options) {
    return new Intl.DateTimeFormat("es-CL", { ...options, timeZone: "UTC" }).format(civilInstant(date));
}

function offset(instant) {
    return offsetFormatter.formatToParts(instant).find(part => part.type === "timeZoneName").value.replace(/^GMT/, "UTC");
}

export function slotLabels(slots) {
    const labels = new Map();
    const counts = new Map();
    for (const slot of slots) {
        const hour = timeFormatter.format(new Date(slot.start));
        labels.set(slot.start, hour);
        const key = slot.date + " " + hour;
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    for (const slot of slots) {
        const hour = labels.get(slot.start);
        const startOffset = offset(new Date(slot.start));
        const endOffset = offset(new Date(slot.end));
        if (counts.get(slot.date + " " + hour) > 1 || startOffset !== endOffset) {
            labels.set(slot.start, hour + " (" + startOffset + ")");
        }
    }
    return labels;
}

export function slotDescription(slot, label) {
    const start = new Date(slot.start);
    const end = new Date(slot.end);
    const endLabel = timeFormatter.format(end) + (offset(start) !== offset(end) ? " (" + offset(end) + ")" : "");
    return civilLabel(slot.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
        + " · " + label + "–" + endLabel + " · 30 minutos";
}

function asSlot(record, week, now) {
    if (!record || !datePattern.test(record.date) || !instantPattern.test(record.start)
        || !instantPattern.test(record.end) || !/^[a-f0-9]{64}$/.test(record.slot_ref)) return null;
    const start = new Date(record.start);
    const end = new Date(record.end);
    if (!(start.getTime() > now) || end - start !== 30 * 60_000 || start.toISOString() !== record.start
        || end.toISOString() !== record.end || record.date !== santiagoDate(start)
        || record.date < week || record.date > addCivilDays(week, 6)) return null;
    return { date: record.date, start: record.start, end: record.end, slot_ref: record.slot_ref };
}

export class MeetingHttpError extends Error {
    constructor(status, code, retryAfter = 0) {
        super(code);
        this.status = status;
        this.code = code;
        this.retryAfter = retryAfter;
    }
}

export async function readPreviewConfig() {
    if (location.hostname !== "127.0.0.1") return null;
    const response = await fetch("/reuniones/config.json", { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(6000) });
    if (!response.ok) return null;
    const value = await response.json();
    return value.enabled && endpointPattern.test(value.endpoint)
        && Number.isInteger(value.horizonDays) && value.horizonDays > 0 && value.horizonDays <= 90
        && value.privacy?.text && value.privacy.version && value.siteKey ? value : null;
}

export function readRetryAfter(value, now = Date.now()) {
    if (!value) return 0;
    if (/^\d+$/.test(value)) return Number(value) * 1000;
    return Math.max(0, Date.parse(value) - now) || 0;
}

async function request(url, options = {}) {
    const response = await fetch(url, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", ...options });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
        throw new MeetingHttpError(response.status, result?.error ?? "UNKNOWN_ERROR", readRetryAfter(response.headers.get("Retry-After")));
    }
    return { status: response.status, result };
}

export async function listSlots(config, week, signal, now = Date.now()) {
    const url = new URL(config.endpoint);
    url.searchParams.set("week_start", week);
    const { result } = await request(url, { signal });
    if (!Array.isArray(result?.slots)) throw new Error("INVALID_SLOTS");
    const unique = new Map();
    const through = addCivilDays(santiagoDate(new Date(now)), config.horizonDays - 1);
    for (const record of result.slots) {
        const slot = asSlot(record, week, now);
        if (slot && slot.date <= through) unique.set(slot.start, slot);
    }
    return [...unique.values()].sort((a, b) => a.start.localeCompare(b.start));
}

export async function sendRequest(config, payload) {
    const { result, status } = await request(config.endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12_000),
    });
    if (![200, 201].includes(status) || result?.status !== "received"
        || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(result.request_id)) throw new Error("INVALID_RECEIPT");
    return result.request_id;
}

export function visitorFields(form) {
    return {
        name: form.elements.namedItem("name").value.trim(),
        email: form.elements.namedItem("email").value.trim().toLowerCase(),
        company: form.elements.namedItem("company").value.trim(),
        message: form.elements.namedItem("message").value.trim(),
    };
}

export function validateVisitor({ name, email, company, message }) {
    const unsafe = /[<>\u0000-\u001f\u007f-\u009f]/;
    const emailSyntax = /^[a-z0-9_+.%!-]+@[a-z0-9]+([.-][a-z0-9]+)*\.[a-z]{2,63}$/;
    const local = email.split("@", 1)[0];
    return {
        name: name.length < 2 || name.length > 100 || unsafe.test(name) ? "Escribe un nombre de 2 a 100 caracteres en texto simple." : "",
        email: email.length > 254 || local.length > 64 || /(^\.|\.$|\.\.)/.test(local) || !emailSyntax.test(email)
            ? "Escribe un correo válido, por ejemplo nombre@empresa.cl." : "",
        company: company.length > 120 || unsafe.test(company) ? "Usa texto simple de hasta 120 caracteres." : "",
        message: message.length > 600 || unsafe.test(message.replace(/[\r\n\t]/g, "")) ? "Usa texto simple de hasta 600 caracteres." : "",
    };
}
