// Copy this test entrypoint into the disposable Supabase stack only.
import { createPublicMeetingHandler, publicMeetingDatabase, readPublicIntakeConfig } from "../_shared/ism-meeting/public-intake.ts";

const env = (name: string) => Deno.env.get(name);
if (env("ISM_MEETING_TURNSTILE_SECRET") !== "m43-synthetic-siteverify-only") {
    throw new Error("The M4.3 fixture requires its synthetic server configuration");
}

const spent = new Set<string>();
const siteverify: typeof fetch = async (url, options) => {
    if (url !== "https://challenges.cloudflare.com/turnstile/v0/siteverify" || !(options?.body instanceof URLSearchParams)) {
        throw new Error("Unexpected test Siteverify request");
    }
    const token = options.body.get("response") ?? "";
    const success = /^fixture-ok-[a-f0-9-]{36}$/.test(token) && !spent.has(token);
    if (success) spent.add(token);
    return Response.json({ success, hostname: "127.0.0.1", action: "ism_meeting_request" });
};

Deno.serve(createPublicMeetingHandler(readPublicIntakeConfig(env), publicMeetingDatabase(env), siteverify));
