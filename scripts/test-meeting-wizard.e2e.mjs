import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import { openFixture, startWeb, writePreviewConfig } from "./fixtures/meeting-preview.mjs";

test("real Wizard browser → M4.1 handler → Supabase → receipt", { timeout: 90_000 }, async t => {
    const stack = process.env.ISM_MEETING_M41_STACK;
    const api = process.env.ISM_MEETING_M41_API_URL;
    const worker = process.env.ISM_MEETING_M41_WORKER_KEY;
    assert.match(stack ?? "", /^ism-meeting-m41-[0-9a-f]{8}$/);
    assert.match(api ?? "", /^http:\/\/127\.0\.0\.1:\d+$/);
    assert.ok(worker, "Synthetic worker key required");
    const project = resolve(tmpdir(), stack);
    const database = "supabase_db_" + stack;
    const configFile = await readFile(join(project, "supabase", "config.toml"), "utf8");
    assert.equal(new URL(api).port, configFile.match(/^\[api\][\s\S]*?^port = (\d+)$/m)?.[1]);
    const dockerContext = execFileSync("docker", ["context", "show"], { encoding: "utf8" }).trim();
    const docker = ["--context", dockerContext];
    const cmd = (args, input) => execFileSync("docker", [...docker, ...args], { input, encoding: "utf8", timeout: 15000 }).trim();
    const daemon = cmd(["context", "inspect", dockerContext, "--format", "{{.Endpoints.docker.Host}}"]);
    assert.match(daemon, /^(npipe:\/\/\/\/\.\/pipe\/|unix:\/\/\/)/);
    assert.equal(resolve(cmd(["inspect", "--format", '{{index .Config.Labels "com.supabase.cli.workdir"}}', database])), project);
    const kong = cmd(["port", "supabase_kong_" + stack, "8000/tcp"]);
    assert.ok(kong.split(/\r?\n/).some(line => line.endsWith(":" + new URL(api).port)));
    const sql = input => cmd(["exec", "-i", database, "psql", "-X", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-Atq"], input);

    const policy = sql("select enabled,privacy_version,horizon_days from private.ism_meeting_public_policy;");
    const [enabled, version, horizon] = policy.split("|");
    assert.equal(enabled, "f", "Start with the existing synthetic intake disabled");
    assert.equal(version, "local-m41-v1");
    assert.match(horizon, /^\d+$/);
    const host = sql("select host_id from private.ism_meeting_hosts where is_primary;");
    assert.equal(host, "00000000-0000-4000-a000-000000000001");
    const [week, distance] = sql(`select d.day, d.i from (
        select (date_trunc('week',now() at time zone 'America/Santiago')::date + i*7) as day, i
        from generate_series(1,4) i
    ) d where not exists (select from private.ism_meeting_weeks w where w.host_id='${host}' and w.week_start=d.day)
    order by d.i limit 1;`).split("|");
    assert.match(week, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(distance, /^[1-4]$/);
    const slots = JSON.stringify([{ local_start: week + "T18:30", available: true }]);
    const wanted = sql(`select to_char((date '${week}' + time '18:30') at time zone 'America/Santiago' at time zone 'UTC',
        'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');`);
    t.after(() => {
        assert.equal(sql("update private.ism_meeting_public_policy set enabled=false where singleton and privacy_version='local-m41-v1' returning enabled;"), "f");
    });
    sql(`begin;
        update private.ism_meeting_public_policy set enabled=true where singleton and privacy_version='local-m41-v1' and not enabled;
        set local request.jwt.claim.sub = '${host}';
        set local role authenticated;
        select public.save_ism_meeting_week('${host}', '${week}', 0, '${slots}');
        commit;`);

    const backend = process.env.ISM_MEETING_M41_ROOT;
    assert.ok(backend);
    const path = pathToFileURL(resolve(backend, "supabase/functions/_shared/ism-meeting/public-intake.ts")).href;
    const { createPublicMeetingHandler, readPublicIntakeConfig, publicMeetingDatabase } = await import(path);
    const port = 4186;
    const origin = "http://127.0.0.1:" + port;
    const env = key => ({
        ISM_MEETING_PUBLIC_ENABLED: "true",
        ISM_MEETING_ALLOWED_ORIGINS: origin,
        ISM_MEETING_SIGNING_SECRET: randomSecret,
        ISM_MEETING_TURNSTILE_SECRET: "synthetic-browser-siteverify",
        SUPABASE_URL: api,
        SUPABASE_SERVICE_ROLE_KEY: worker,
    })[key];
    const randomSecret = randomBytes(32).toString("hex");
    let challenges = 0;
    const requests = [];
    const handler = createPublicMeetingHandler(readPublicIntakeConfig(env), publicMeetingDatabase(env), async (url, input) => {
        assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
        challenges++;
        return Response.json({ success: input.body.get("response").startsWith("fixture-ok-"), hostname: "127.0.0.1", action: "ism_meeting_request" });
    });
    const fixture = await openFixture(origin, async request => {
        assert.equal(request.headers.has("authorization"), false);
        assert.equal(request.headers.has("apikey"), false);
        if (request.method !== "POST") return handler(request);
        const payload = await request.clone().json();
        const result = await handler(request);
        requests.push({ payload, status: result.status });
        return result;
    }, { ownCors: false });
    t.after(fixture.close);
    const temp = await mkdtemp(join(tmpdir(), "ism-meeting-m42-e2e-"));
    const file = await writePreviewConfig(temp, fixture.endpoint, { horizonDays: Number(horizon),
        privacy: { version, text: "Aviso sintético de integración local. Usa solo datos ficticios." } });
    const web = await startWeb(port, file);
    t.after(web.close);
    const { chromium } = await import(pathToFileURL(process.env.ISM_MEETING_PLAYWRIGHT).href);
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ baseURL: origin });
    page.setDefaultTimeout(9000);
    await page.route("**/*", route => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
    const email = "m42-" + randomUUID().slice(0, 8) + "@example.test";
    await page.goto("/#contacto");
    await page.getByRole("link", { name: "Agendar reunión" }).click();
    await page.locator("label.goal-card").first().click();
    await page.getByRole("button", { name: "Continuar" }).click();
    for (let i = 0; i < Number(distance); i++) {
        const nextWeek = page.getByRole("button", { name: "Semana siguiente" });
        await nextWeek.click();
        await page.locator("#schedule[aria-busy=false]").waitFor();
    }
    await page.locator('#date-options input[value="' + week + '"]').locator("..").click();
    await page.locator('#hour-options input[value="' + wanted + '"]').locator("..").click();
    await page.getByRole("button", { name: "Continuar" }).click();
    await page.getByLabel("Nombre completo").fill("Persona E2E sintética");
    await page.getByLabel("Correo electrónico").fill(email);
    await page.getByRole("button", { name: "Continuar" }).click();
    assert.match(await page.locator("#review-slot").textContent(), /18:30–19:00/);
    await page.getByRole("checkbox", { name: /acepto el aviso/ }).check();
    await page.getByRole("button", { name: "Completar verificación de prueba" }).click();
    await page.getByRole("button", { name: "Enviar solicitud" }).click();
    await page.getByRole("heading", { name: "Solicitud recibida, pendiente de confirmación" }).waitFor();
    assert.equal(requests.length, 1);
    assert.equal(requests[0].status, 201);
    assert.equal(requests[0].payload.slot_start, wanted);
    assert.ok(/^[a-f0-9]{64}$/.test(requests[0].payload.slot_ref));
    assert.equal(challenges, 1);
    const id = (await page.locator("#receipt-id").textContent()).replace("Referencia ", "");
    assert.match(id, /^[a-f0-9-]{36}$/);
    assert.equal(sql(`select count(*) from private.ism_meeting_requests where id='${id}' and visitor_email='${email}'
        and visitor_goal='new_project' and ended_at is null and privacy_accepted_at is not null and privacy_version='${version}';`), "1");
    assert.equal(sql(`select count(*) from private.ism_meeting_occupancy where request_id='${id}';`), "1");
    assert.equal(sql(`select count(*) from private.ism_meeting_agenda_events where request_id='${id}' and kind='request_held' and details='{}';`), "1");
    const listed = await (await fetch(fixture.endpoint + "?week_start=" + week, { headers: { origin } })).json();
    assert.ok(listed.slots.every(slot => slot.start !== wanted));
});
