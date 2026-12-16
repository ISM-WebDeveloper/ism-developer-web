import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import { edgePath, startWeb, writePreviewConfig } from "./fixtures/meeting-preview.mjs";

const stack = process.env.ISM_MEETING_M43_STACK;
const api = process.env.ISM_MEETING_M43_API_URL;
const appRoot = process.env.ISM_MEETING_M43_APP_ROOT;
const anon = process.env.ISM_MEETING_M43_ANON_KEY;
const port = 4191;
const origin = "http://127.0.0.1:" + port;
const host = "00000000-0000-4000-a000-000000000001";
const version = "local-m43-v1";
const label = "Quiero desarrollar un proyecto desde cero";

test("M4.3 Wizard → Deno Edge Runtime → Supabase → administrative card", { timeout: 120_000 }, async t => {
    assert.match(stack ?? "", /^ism-meeting-m43-[0-9a-f]{8}$/);
    assert.match(api ?? "", /^http:\/\/127\.0\.0\.1:\d+$/);
    assert.ok(anon && appRoot, "Local fixture configuration is required");
    const project = resolve(tmpdir(), stack);
    const database = "supabase_db_" + stack;
    const config = await readFile(join(project, "supabase", "config.toml"), "utf8");
    assert.equal(new URL(api).port, config.match(/^\[api\][\s\S]*?^port = (\d+)$/m)?.[1]);
    const dockerContext = execFileSync("docker", ["context", "show"], { encoding: "utf8" }).trim();
    const cmd = (args, input) => execFileSync("docker", ["--context", dockerContext, ...args],
        { input, encoding: "utf8", timeout: 15_000 }).trim();
    assert.match(cmd(["context", "inspect", dockerContext, "--format", "{{.Endpoints.docker.Host}}"]), /^(npipe:\/\/\/\/\.\/pipe\/|unix:\/\/\/)/);
    assert.equal(resolve(cmd(["inspect", "--format", '{{index .Config.Labels "com.supabase.cli.workdir"}}', database])), project);
    const kong = cmd(["port", "supabase_kong_" + stack, "8000/tcp"]);
    assert.ok(kong.split(/\r?\n/).some(line => line.endsWith(":" + new URL(api).port)));
    assert.equal(cmd(["inspect", "--format", "{{.State.Running}}", "supabase_edge_runtime_" + stack]), "true");

    const sql = input => cmd(["exec", "-i", database, "psql", "-X", "-U", "postgres", "-d", "postgres",
        "-v", "ON_ERROR_STOP=1", "-Atq"], input);
    const endpoint = api + edgePath;
    const [week, weeksAhead] = sql("select day, i from (" +
        "select date_trunc('week',clock_timestamp() at time zone 'America/Santiago')::date + i*7 as day, i from generate_series(1,4) i" +
        ") days where not exists (select from private.ism_meeting_weeks where week_start=day) order by i limit 1;").split("|");
    assert.match(week, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(weeksAhead, /^[1-4]$/);
    const availability = new URL(endpoint);
    availability.searchParams.set("week_start", week);
    assert.equal((await fetch(availability, { headers: { origin } })).status, 503);
    assert.equal(sql("select count(*) from private.ism_meeting_public_policy where enabled;"), "0");
    assert.equal(sql("select status from public.profiles where id='" + host + "' and role='ism_admin';"), "active");
    const opportunity = sql("select id from public.business_opportunities order by id limit 1;");
    assert.match(opportunity, /^[a-f0-9-]{36}$/);
    const privateTitle = "M43 synthetic private appointment";
    const iso = time => sql("select to_char((date '" + week + "' + time '" + time +
        "') at time zone 'America/Santiago' at time zone 'UTC','YYYY-MM-DD\"T\"HH24:MI:SS.MS\"Z\"');");
    const privateUtc = iso("09:30");
    const initialUtc = iso("10:00");
    const sharedUtc = iso("10:30");
    const privacyUtc = iso("11:00");
    const openUtc = iso("11:30");
    const offered = JSON.stringify(["09:30", "10:00", "10:30", "11:00", "11:30", "12:00"]
        .map(time => ({ local_start: week + "T" + time, available: true })));
    const disable = () => sql("update private.ism_meeting_public_policy set enabled=false where singleton and privacy_version in ('local-m43-v1','local-m43-v2');");
    t.after(async () => {
        disable();
        assert.equal(sql("select count(*) from private.ism_meeting_public_policy where enabled;"), "0");
        assert.equal((await fetch(availability, { headers: { origin } })).status, 503);
    });
    sql([
        "begin;",
        "insert into private.ism_meeting_public_policy (singleton,enabled,horizon_days,privacy_version) values (true,true,60,'" + version + "') " +
            "on conflict (singleton) do update set enabled=true,horizon_days=60,privacy_version=excluded.privacy_version;",
        "set local request.jwt.claim.sub = '" + host + "';",
        "set local role authenticated;",
        "select public.configure_ism_meeting_host('" + host + "',60,0,true);",
        "select public.save_ism_meeting_week('" + host + "','" + week + "',0,'" + offered + "');",
        "select public.create_ism_meeting('" + randomUUID() + "','opportunity','" + opportunity + "',null,null,'" + privateTitle +
            "','Local synthetic test','" + privateUtc + "',30,'" + host + "','{}'::text[],'invite_only',2);",
        "commit;",
    ].join("\n"));

    const temp = await mkdtemp(join(tmpdir(), "ism-meeting-m43-browser-real-"));
    const media = process.env.ISM_MEETING_CAPTURE_DIR ?? temp;
    await mkdir(media, { recursive: true });
    const siteConfig = await writePreviewConfig(temp, endpoint, { horizonDays: 60,
        privacy: { version, text: "Aviso sintético M4.3 para la prueba local." } });
    const web = await startWeb(port, siteConfig);
    t.after(web.close);
    const { chromium } = await import(pathToFileURL(process.env.ISM_MEETING_PLAYWRIGHT).href);
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const widget = await readFile(new URL("./fixtures/meeting-turnstile.js", import.meta.url), "utf8");
    const posts = [];
    const errors = [];
    async function visitor(name, email, utc) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, baseURL: origin, timezoneId: "Pacific/Kiritimati" });
        await ctx.route("**/*", route => {
            const url = new URL(route.request().url());
            if (url.href === api + "/fixture-turnstile.js") {
                return route.fulfill({ contentType: "text/javascript", body: widget });
            }
            return [origin, api].includes(url.origin) ? route.continue() : route.abort();
        });
        const page = await ctx.newPage();
        page.setDefaultTimeout(10_000);
        page.on("pageerror", error => errors.push(error.message));
        page.on("request", request => {
            if (request.url() === endpoint && request.method() === "POST") {
                const headers = request.headers();
                posts.push({ payload: request.postDataJSON(), hasCredentials: Boolean(headers.authorization || headers.apikey || headers.cookie) });
            }
        });
        await page.goto("/#contacto");
        await page.getByRole("link", { name: "Agendar reunión" }).click();
        await page.locator(".goal-card").first().click();
        await page.getByRole("button", { name: "Continuar" }).click();
        for (let i = 0; i < Number(weeksAhead); i++) {
            await page.getByRole("button", { name: "Semana siguiente" }).click();
            await page.locator("#schedule[aria-busy=false]").waitFor();
        }
        await pick(page, utc);
        await page.getByLabel("Nombre completo").fill(name);
        await page.getByLabel("Correo electrónico").fill(email);
        await page.getByRole("button", { name: "Continuar" }).click();
        await consent(page).check();
        await challenge(page).click();
        return page;
    }
    const consent = page => page.getByRole("checkbox", { name: /acepto el aviso/ });
    const challenge = page => page.getByRole("button", { name: "Completar verificación de prueba" });
    const submit = page => page.getByRole("button", { name: "Enviar solicitud" });
    const pending = page => page.getByRole("heading", { name: "Solicitud recibida, pendiente de confirmación" });
    const result = page => page.waitForResponse(response => response.url() === endpoint && response.request().method() === "POST");
    const chooseHour = (page, utc) => page.locator('#hour-options input[value="' + utc + '"]').locator("..");
    async function pick(page, utc) {
        await page.locator('#date-options input[value="' + week + '"]').locator("..").click();
        await chooseHour(page, utc).click();
        await page.getByRole("button", { name: /^(Continuar|Volver a revisión)$/ }).click();
    }
    const getAvailability = async () => {
        const response = await fetch(availability, { headers: { origin } });
        assert.equal(response.status, 200);
        return response.json();
    };
    let receiptId;
    let originalIntent;

    await t.test("GET privacy, ambiguous 201, duplicate click and real 200 receipt", async () => {
        const initial = await getAvailability();
        assert.deepEqual(Object.keys(initial), ["slots"]);
        assert.ok(initial.slots.every(slot => Object.keys(slot).sort().join(",") === "date,end,slot_ref,start"));
        assert.ok(initial.slots.some(slot => slot.start === initialUtc));
        assert.ok(initial.slots.every(slot => slot.start !== privateUtc));
        assert.equal(JSON.stringify(initial).includes(privateTitle), false);
        const denied = await fetch(availability, { headers: { origin: "http://127.0.0.1:4198" } });
        assert.equal(denied.status, 403);
        assert.deepEqual(await denied.json(), { error: "ORIGIN_DENIED" });
        const page = await visitor("Persona sintética M43", "primera@m43.example.test", initialUtc);
        const initialCount = posts.length;
        const review = await page.locator("#review-slot").textContent();
        assert.match(review, /lunes, .*10:00–10:30/);
        await page.route(endpoint, async route => {
            const saved = await route.fetch({ maxRetries: 0 });
            assert.equal(saved.status(), 201);
            receiptId = (await saved.json()).request_id;
            await route.abort("failed");
        }, { times: 1 });
        await submit(page).dblclick();
        await page.getByRole("alert").getByText(/No pudimos comprobar el envío/).waitFor();
        assert.equal(posts.length, initialCount + 1);
        originalIntent = posts.at(-1).payload;
        const repeat = result(page);
        await submit(page).click();
        assert.equal((await repeat).status(), 200);
        await pending(page).waitFor();
        assert.equal(posts.at(-1).payload.idempotency_key, originalIntent.idempotency_key);
        assert.equal(posts.at(-1).payload.turnstile_token, undefined);
        assert.match(receiptId, /^[a-f0-9-]{36}$/);
        assert.equal(await page.locator("#receipt-id").textContent(), "Referencia " + receiptId);
        assert.equal(sql("select count(*) from private.ism_meeting_occupancy where request_id='" + receiptId + "';"), "1");
        assert.ok((await getAvailability()).slots.every(slot => slot.start !== initialUtc));
        await page.context().close();
    });

    await t.test("active administrator sees the matched date, time, pending state and contact fields", async s => {
        assert.match(receiptId ?? "", /^[a-f0-9-]{36}$/);
        const seed = await readFile(join(appRoot, "supabase/seed.sql"), "utf8");
        const email = "admin@local.ism.test";
        const entry = seed.match(/'admin@local\.ism\.test',\s*extensions\.crypt\('([^']+)'/);
        assert.ok(entry, "Synthetic admin fixture required");
        const auth = await fetch(api + "/auth/v1/token?grant_type=password", {
            method: "POST", headers: { "content-type": "application/json", apikey: anon }, body: JSON.stringify({ email, password: entry[1] }),
        });
        assert.equal(auth.status, 200);
        const session = await auth.json();
        assert.equal(session.user?.id, host);
        const detail = await fetch(api + "/rest/v1/rpc/get_ism_meeting_request", {
            method: "POST", headers: { "content-type": "application/json", apikey: anon, authorization: "Bearer " + session.access_token },
            body: JSON.stringify({ p_id: receiptId, p_host_id: host }),
        });
        assert.equal(detail.status, 200);
        const adminDetail = await detail.json();
        assert.equal(adminDetail.id, receiptId);
        assert.equal(new Date(adminDetail.starts_at).toISOString(), originalIntent.slot_start);
        assert.equal(adminDetail.state, "pending");
        const { createServer } = await import(pathToFileURL(join(appRoot, "node_modules/vite/dist/node/index.js")).href);
        const vite = await createServer({ root: appRoot, envDir: false, cacheDir: join(temp, "vite"),
            define: { "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(api), "import.meta.env.VITE_SUPABASE_ANON_KEY": JSON.stringify(anon),
                "import.meta.env.VITE_ISM_ENVIRONMENT": "undefined" },
            server: { host: "127.0.0.1", port: 0, strictPort: true, hmr: false } });
        s.after(() => vite.close());
        await vite.listen();
        const adminOrigin = new URL(vite.resolvedUrls.local[0]).origin;
        const ctx = await browser.newContext({ baseURL: adminOrigin, viewport: { width: 1440, height: 900 }, timezoneId: "Pacific/Kiritimati" });
        s.after(() => ctx.close());
        await ctx.addInitScript(({ adminOrigin, session }) => {
            if (location.origin === adminOrigin) sessionStorage.setItem("ism-proyect-session-v1", JSON.stringify(session));
        }, { adminOrigin, session });
        await ctx.route("**/*", route => [adminOrigin, api].includes(new URL(route.request().url()).origin) ? route.continue() : route.abort());
        const page = await ctx.newPage();
        await page.goto("/meetings/availability/manage?host=" + host + "&week=" + week);
        await page.getByRole("button", { name: /^Lunes 10:00–/ }).click({ timeout: 15_000 });
        const dialog = page.getByRole("dialog", { name: "Solicitud de reunión" });
        for (const text of ["Solicitada", originalIntent.name, originalIntent.email, label, "30 minutos"]) {
            await dialog.getByText(text, { exact: true }).waitFor();
        }
        const day = String(Number(week.slice(-2)));
        const dateShown = await dialog.locator("dl div").filter({ has: page.getByText("Inicio", { exact: true }) }).locator("dd").textContent();
        assert.match(dateShown, /10:00/);
        assert.ok(dateShown.includes(day));
        await dialog.screenshot({ path: join(media, "ficha-administrativa-e2e.png"), animations: "disabled" });
    });

    await t.test("two visitors compete for one interval, with 201/409 and recovery with data preserved", async () => {
        const emails = ["competencia-a@m43.example.test", "competencia-b@m43.example.test"];
        const visitors = await Promise.all(emails.map((email, i) => visitor("Persona simultánea " + i, email, sharedUtc)));
        const replies = visitors.map(result);
        await Promise.all(visitors.map(page => submit(page).click()));
        const resultCodes = (await Promise.all(replies)).map(response => response.status());
        assert.deepEqual([...resultCodes].sort(), [201, 409]);
        await pending(visitors[resultCodes.indexOf(201)]).waitFor();
        const loser = resultCodes.indexOf(409);
        await visitors[loser].getByRole("alert").getByText(/Ese horario ya no está disponible/).waitFor();
        await pick(visitors[loser], openUtc);
        assert.ok((await visitors[loser].locator("#review-details").textContent()).includes(emails[loser]));
        assert.equal(sql("select count(*) from private.ism_meeting_occupancy where lower(occupied)='" + sharedUtc + "';"), "1");
        await Promise.all(visitors.map(page => page.context().close()));
    });

    await t.test("expired challenge renews; updated privacy forces explicit consent and a new intent", async () => {
        const page = await visitor("Persona privacidad M43", "privacidad@m43.example.test", privacyUtc);
        await page.evaluate(() => dispatchEvent(new Event("ism-fixture-challenge-expired")));
        await submit(page).click();
        await page.getByRole("alert").getByText(/Completa la verificación/).waitFor();
        await page.getByRole("button", { name: "Renovar verificación" }).click();
        await challenge(page).click();
        sql("update private.ism_meeting_public_policy set privacy_version='local-m43-v2' where singleton;");
        await writePreviewConfig(temp, endpoint, { horizonDays: 60,
            privacy: { version: "local-m43-v2", text: "Segundo aviso sintético de prueba M4.3." } });
        const outdated = result(page);
        await submit(page).click();
        assert.equal((await outdated).status(), 409);
        await page.getByRole("alert").getByText(/El aviso cambió/).waitFor();
        assert.equal(await consent(page).isChecked(), false);
        assert.match(await page.locator("#privacy-version").textContent(), /local-m43-v2/);
        const previousKey = posts.at(-1).payload.idempotency_key;
        await consent(page).check();
        await challenge(page).click();
        const updated = result(page);
        await submit(page).click();
        assert.equal((await updated).status(), 201);
        await pending(page).waitFor();
        assert.notEqual(posts.at(-1).payload.idempotency_key, previousKey);
        assert.equal(posts.at(-1).payload.privacy_version, "local-m43-v2");
        await page.context().close();
    });

    await t.test("settled hold expiry releases the effective slot and reconciles once with audit", async () => {
        assert.match(receiptId ?? "", /^[a-f0-9-]{36}$/);
        sql("update private.ism_meeting_requests set created_at=clock_timestamp()-interval '2 min', " +
            "expires_at=clock_timestamp()-interval '1 min' where id='" + receiptId + "';");
        assert.ok((await getAvailability()).slots.some(slot => slot.start === initialUtc));
        const reconcile = "begin; set local request.jwt.claim.sub='" + host + "'; set local role authenticated; " +
            "select public.expire_ism_meeting_requests('" + host + "'); commit;";
        assert.equal(sql(reconcile), "1");
        assert.equal(sql(reconcile), "0");
        assert.equal(sql("select ended_reason from private.ism_meeting_requests where id='" + receiptId + "';"), "expired");
        assert.equal(sql("select count(*) from private.ism_meeting_occupancy where request_id='" + receiptId + "';"), "0");
        assert.equal(sql("select count(*) from private.ism_meeting_agenda_events where request_id='" + receiptId +
            "' and kind='request_expired' and origin='expiry' and actor_id='" + host + "';"), "1");
    });

    await t.test("browser reads Retry-After via Kong and disables sending; closed intake returns 503", async () => {
        const visitorRated = await visitor("Persona cuota M43", "cuota@m43.example.test", openUtc);
        const bucket = "date_bin(interval '10 minutes',statement_timestamp(),timestamptz '2000-01-01 00:00:00Z')";
        sql("insert into private.ism_meeting_public_quota(bucket_start,scope,subject,attempts) values (" + bucket +
            ",'submit','global',100) on conflict (bucket_start,scope,subject) do update set attempts=100;");
        const rated = result(visitorRated);
        await submit(visitorRated).click();
        assert.equal((await rated).status(), 429);
        await visitorRated.getByRole("alert").getByText(/Vuelve a intentarlo en 10 min/).waitFor();
        assert.equal(await submit(visitorRated).isDisabled(), true);
        await visitorRated.context().close();
        sql("delete from private.ism_meeting_public_quota where scope='submit' and subject='global' and attempts=100;");
        const visitorClosed = await visitor("Persona cierre M43", "cierre@m43.example.test", openUtc);
        disable();
        const closed = result(visitorClosed);
        await submit(visitorClosed).click();
        assert.equal((await closed).status(), 503);
        await visitorClosed.getByText("La agenda no está disponible en este momento.").waitFor();
        assert.equal(await visitorClosed.locator("#hour-options input").count(), 0);
        await visitorClosed.context().close();
    });
    assert.ok(posts.every(post => !post.hasCredentials));
    assert.equal(errors.length, 0);
});
