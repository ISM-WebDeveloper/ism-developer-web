import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import { addCivilDays, monday, santiagoDate } from "../reuniones/meeting-api.js";
import { edgePath, mockSlots, openFixture, startWeb, writePreviewConfig } from "./fixtures/meeting-preview.mjs";

const { chromium } = await import(pathToFileURL(process.env.ISM_MEETING_PLAYWRIGHT).href);
const port = Number(process.env.ISM_MEETING_TEST_PORT ?? 4183);
const origin = "http://127.0.0.1:" + port;
const temp = await mkdtemp(join(tmpdir(), "ism-meeting-m42-browser-"));
const media = process.env.ISM_MEETING_CAPTURE_DIR ?? join(temp, "capturas");
await mkdir(media, { recursive: true });
const fixtureNow = new Date("2027-03-30T16:00:00.000Z");
const today = santiagoDate(fixtureNow);
const week = monday(today);
const alternateWeek = addCivilDays(week, 7);
const eu = {
    early: { date: "2027-04-03", start: "2027-04-04T02:00:00.000Z", end: "2027-04-04T02:30:00.000Z", slot_ref: "b".repeat(64) },
    late: { date: "2027-04-03", start: "2027-04-04T03:00:00.000Z", end: "2027-04-04T03:30:00.000Z", slot_ref: "c".repeat(64) },
};

test("Wizard M4.2 in Chromium with a synthetic HTTP service", { timeout: 120_000 }, async t => {
    const posts = [];
    const gets = [];
    const receipts = new Map();
    let effect;
    let missingSlot;
    let loadIssue;
    const fixture = await openFixture(origin, async request => {
        if (request.method === "GET") {
            const requested = new URL(request.url).searchParams.get("week_start");
            gets.push(requested);
            if (loadIssue) {
                const status = loadIssue;
                loadIssue = undefined;
                return Response.json({ error: "BOOKING_UNAVAILABLE" }, { status });
            }
            const rows = requested === alternateWeek ? [] : mockSlots(requested, today);
            if (requested === week) rows.push(eu.early, eu.late);
            return Response.json({ slots: rows.filter(slot => slot.start !== missingSlot) });
        }
        const body = await request.json();
        posts.push(body);
        const previous = receipts.get(body.idempotency_key);
        if (previous) return Response.json({ request_id: previous, status: "received" }, { status: 200 });
        if (effect) {
            const fail = effect;
            effect = undefined;
            return Response.json({ error: fail.code }, { status: fail.status, headers: fail.headers });
        }
        const id = randomUUID();
        receipts.set(body.idempotency_key, id);
        await new Promise(resolve => setTimeout(resolve, 110));
        return Response.json({ request_id: id, status: "received" }, { status: 201 });
    });
    t.after(fixture.close);
    const file = await writePreviewConfig(temp, fixture.endpoint, { horizonDays: 11, arbitrarySecret: "never-send-this-value",
        privacy: { version: "local-m42-v1", text: "Aviso de prueba. Usa datos ficticios para esta evaluación local." } });
    const web = await startWeb(port, file);
    t.after(web.close);
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const problems = [];
    const outside = new Set();
    async function open(t, opts = {}, path = "/reuniones/") {
        const context = await browser.newContext({ baseURL: origin, viewport: { width: 1440, height: 900 },
            timezoneId: "Pacific/Kiritimati", ...opts });
        t.after(() => context.close());
        await context.route("**/*", route => {
            const url = new URL(route.request().url());
            if (url.hostname === "127.0.0.1") return route.continue();
            outside.add(url.origin);
            return route.abort();
        });
        const page = await context.newPage();
        page.setDefaultTimeout(7000);
        page.on("pageerror", error => problems.push(error.message));
        page.on("console", msg => {
            if (msg.text().includes("Persona sintética") || msg.text().includes("@m42.test")) problems.push("PII in browser console");
        });
        await page.clock.setFixedTime(fixtureNow);
        await page.goto(path);
        return page;
    }
    const goals = [
        ["Quiero desarrollar un proyecto desde cero", "new_project"],
        ["Quiero mejorar un proyecto existente", "improve_project"],
        ["Quiero conocer sus servicios", "learn_services"],
    ];
    const next = page => page.getByRole("button", { name: /^(Continuar|Volver a revisión)$/ });
    const send = page => page.getByRole("button", { name: /Enviar solicitud/ });
    const alert = page => page.locator("#step-error");
    const chosen = page => page.locator("#hour-options input").first();
    const demoChallenge = page => page.getByRole("button", { name: "Completar verificación de prueba" });
    const checkbox = page => page.getByRole("checkbox", { name: /acepto el aviso/ });
    const display = name => name.replace(/\\s+/g, " ");
    async function fill(page, goal = 0, email = "test@m42.test", capture = async () => {}) {
        await page.locator("label.goal-card").nth(goal).click();
        await capture("01-objetivo");
        await next(page).click();
        const slot = await chosen(page).getAttribute("value");
        await chosen(page).locator("..").click();
        await capture("02-horario");
        await next(page).click();
        await page.getByLabel("Nombre completo").fill("Persona sintética");
        await page.getByLabel("Correo electrónico").fill(email);
        await page.getByLabel("Empresa").fill("Empresa de prueba");
        await page.getByLabel("Mensaje").fill("Solo información de prueba");
        await capture("03-datos");
        await next(page).click();
        await demoChallenge(page).waitFor();
        await capture("04-revision");
        return slot;
    }
    async function receipt(page) {
        await page.getByRole("heading", { name: "Solicitud recibida, pendiente de confirmación" }).waitFor();
    }

    await t.test("public entry, all three exact goals and keyboard/focus/validation/correction", async s => {
        const page = await open(s, { reducedMotion: "reduce" }, "/#contacto");
        await page.getByRole("link", { name: "Agendar reunión" }).click();
        await page.getByRole("heading", { name: "Conversemos sobre lo que necesitas" }).waitFor();
        assert.equal(await page.locator(".goal-card").count(), 3);
        for (const [index, [label, code]] of goals.entries()) {
            assert.equal(await page.locator(".goal-card strong").nth(index).textContent(), label);
            assert.equal(await page.locator(".goal-card input").nth(index).getAttribute("value"), code);
        }
        await next(page).click();
        assert.match(await alert(page).textContent(), /Selecciona un objetivo/);
        await page.keyboard.press("Space");
        await page.keyboard.press("ArrowRight");
        assert.equal(await page.locator('input[name="goal"]:checked').getAttribute("value"), "improve_project");
        assert.equal(await page.locator(".goal-card:has(:checked) .selected-text").isVisible(), true);
        await page.screenshot({ path: join(media, "ism-meeting-escritorio-1440.png"), animations: "disabled" });
        await next(page).click();
        assert.equal(await page.locator(":focus").getAttribute("id"), "step-time");
        assert.equal(await page.locator(".stage:not([hidden])").evaluate(el => getComputedStyle(el).animationName), "none");
        await chosen(page).locator("..").click();
        await next(page).click();
        await next(page).click();
        assert.equal(await page.locator(":focus").getAttribute("id"), "name");
        assert.match(await page.locator("#email-error").textContent(), /correo válido/);
        await page.getByLabel("Nombre completo").fill("Persona sintética");
        await page.getByLabel("Correo electrónico").fill("persona@m42.test");
        await page.getByLabel("Mensaje").fill("Texto de verificación");
        await page.getByRole("button", { name: "Anterior" }).click();
        await next(page).click();
        assert.equal(await page.getByLabel("Mensaje").inputValue(), "Texto de verificación");
        await next(page).click();
        await page.getByRole("button", { name: "Editar objetivo" }).click();
        await page.locator("label.goal-card").nth(2).click();
        await next(page).click();
        assert.equal(await page.locator("#review-goal").textContent(), goals[2][0]);
        assert.match(await page.locator("#review-details").textContent(), /persona@m42.test/);
        assert.equal(await checkbox(page).isChecked(), false);
    });

    await t.test("Santiago weeks, empty/error/retry and distinct UTC instants at the repeated hour", async s => {
        const page = await open(s);
        await page.locator("label.goal-card").first().click();
        loadIssue = 502;
        await next(page).click();
        await page.getByText(/No pudimos consultar los horarios/).waitFor();
        await page.getByRole("button", { name: "Volver a consultar" }).click();
        await page.locator('#date-options input[value="2027-04-03"]').locator("..").click();
        const hours = await page.locator("#hour-options label").allTextContents();
        assert.deepEqual(hours.map(display), ["23:00 (UTC-3)", "23:00 (UTC-4)"]);
        assert.equal(await chosen(page).getAttribute("value"), eu.early.start);
        assert.equal(await page.locator("#hour-options input").nth(1).getAttribute("value"), eu.late.start);
        await page.locator("#hour-options input").nth(1).locator("..").click();
        await page.screenshot({ path: join(media, "ism-meeting-escritorio-horarios-1440.png"), animations: "disabled" });
        await page.getByRole("button", { name: "Semana siguiente" }).click();
        await page.getByText("Esta semana no tiene cupos disponibles.").waitFor();
        assert.equal(await page.getByRole("button", { name: "Semana siguiente" }).isDisabled(), true);
        await page.getByRole("button", { name: "Semana anterior" }).click();
        await chosen(page).waitFor({ state: "attached" });
        assert.equal(await page.getByRole("button", { name: "Semana anterior" }).isDisabled(), true);
        assert.ok(gets.includes(week) && gets.includes(alternateWeek));
    });

    await t.test("consent, missing and expired challenge, one 201, and no double submission or storage", async s => {
        const page = await open(s);
        const first = posts.length;
        const instant = await fill(page, 0);
        await send(page).click();
        assert.match(await alert(page).textContent(), /acepta el aviso/);
        await checkbox(page).check();
        await send(page).click();
        assert.match(await alert(page).textContent(), /Completa la verificación/);
        await demoChallenge(page).click();
        await page.evaluate(() => dispatchEvent(new Event("ism-fixture-challenge-expired")));
        await page.getByRole("button", { name: "Renovar verificación" }).click();
        await demoChallenge(page).click();
        await send(page).dblclick();
        await receipt(page);
        assert.equal(posts.length, first + 1);
        const body = posts.at(-1);
        assert.equal(body.slot_start, instant);
        assert.equal(body.slot_ref, "a".repeat(64));
        assert.equal(body.goal, "new_project");
        assert.equal(body.privacy_accepted, true);
        assert.equal(body.privacy_version, "local-m42-v1");
        assert.match(body.idempotency_key, /^[\da-f]{8}-[\da-f]{4}-4/);
        const runtime = await page.evaluate(() => ({ href: location.href, local: { ...localStorage }, session: { ...sessionStorage }, cookie: document.cookie }));
        assert.ok(!JSON.stringify(runtime).includes("@m42.test"));
        assert.equal(runtime.cookie, "");
        const config = await (await fetch(origin + "/reuniones/config.json")).text();
        assert.doesNotMatch(config, /never-send-this-value|service_role|signing_secret/i);
    });

    await t.test("lost response recovers identical 200 with original UUID and without a second challenge", async s => {
        const page = await open(s);
        await fill(page, 1, "retry@m42.test");
        await checkbox(page).check();
        await demoChallenge(page).click();
        await page.route("**/functions/v1/ism-meeting-public", async route => {
            const accepted = await route.fetch({ maxRetries: 0 });
            assert.equal(accepted.status(), 201);
            await route.abort("failed");
        }, { times: 1 });
        await send(page).click();
        await alert(page).getByText(/No pudimos comprobar el envío/).waitFor();
        const first = posts.at(-1);
        assert.equal(first.goal, "improve_project");
        await send(page).click();
        await receipt(page);
        const second = posts.at(-1);
        assert.equal(second.idempotency_key, first.idempotency_key);
        assert.equal(second.slot_ref, first.slot_ref);
        assert.equal(second.turnstile_token, undefined);
    });

    await t.test("409 lost slot returns to calendar, keeps contact data and generates a new intent", async s => {
        const page = await open(s);
        missingSlot = await fill(page, 2, "conflict@m42.test");
        await checkbox(page).check();
        await demoChallenge(page).click();
        effect = { code: "SLOT_UNAVAILABLE", status: 409 };
        await send(page).click();
        await alert(page).getByText(/Ese horario ya no está disponible/).waitFor();
        const first = posts.at(-1);
        assert.equal(first.goal, "learn_services");
        await chosen(page).locator("..").click();
        await next(page).click();
        assert.match(await page.locator("#review-details").textContent(), /conflict@m42.test/);
        await demoChallenge(page).click();
        await send(page).click();
        await receipt(page);
        assert.notEqual(posts.at(-1).idempotency_key, first.idempotency_key);
        assert.notEqual(posts.at(-1).slot_start, first.slot_start);
        missingSlot = undefined;
    });

    await t.test("changed privacy clears consent and requires a new version; challenge failures renew", async s => {
        const page = await open(s);
        await fill(page, 0, "privacy@m42.test");
        await checkbox(page).check();
        await demoChallenge(page).click();
        await writePreviewConfig(temp, fixture.endpoint, { horizonDays: 11,
            privacy: { version: "local-m42-v2", text: "Aviso actualizado de prueba en el entorno local." } });
        effect = { code: "PRIVACY_VERSION_CHANGED", status: 409 };
        await send(page).click();
        await alert(page).getByText(/El aviso cambió/).waitFor();
        assert.equal(await checkbox(page).isChecked(), false);
        assert.match(await page.locator("#privacy-version").textContent(), /local-m42-v2/);
        const expired = posts.at(-1);
        await checkbox(page).check();
        effect = { code: "CHALLENGE_REQUIRED", status: 403 };
        // A previously used widget must be renewed before trying the revised notice.
        await page.evaluate(() => dispatchEvent(new Event("ism-fixture-challenge-expired")));
        await page.getByRole("button", { name: "Renovar verificación" }).click();
        await demoChallenge(page).click();
        await send(page).click();
        await alert(page).getByText(/Renueva la verificación/).waitFor();
        assert.notEqual(posts.at(-1).idempotency_key, expired.idempotency_key);
        assert.equal(posts.at(-1).privacy_version, "local-m42-v2");
        await demoChallenge(page).click();
        effect = { code: "CHALLENGE_FAILED", status: 403 };
        await send(page).click();
        await alert(page).getByText(/Renueva la verificación/).waitFor();
        await demoChallenge(page).click();
        await send(page).click();
        await receipt(page);
    });

    await t.test("429 respects Retry-After, 503 blocks and reports unavailable", async s => {
        const page = await open(s);
        await fill(page);
        await checkbox(page).check();
        await demoChallenge(page).click();
        effect = { code: "RATE_LIMITED", status: 429, headers: { "retry-after": "5" } };
        await send(page).click();
        await alert(page).getByText(/5 s/).waitFor();
        assert.equal(await send(page).isDisabled(), true);
        await page.clock.setFixedTime(+fixtureNow + 6000);
        await send(page).waitFor();
        await new Promise(resolve => setTimeout(resolve, 5100));
        await demoChallenge(page).click();
        effect = { code: "BOOKING_UNAVAILABLE", status: 503 };
        loadIssue = 503;
        await send(page).click();
        await page.getByText("La agenda no está disponible en este momento.").waitFor();
        assert.equal(await page.locator("#hour-options input").count(), 0);
    });

    for (const width of [1440, 768, 390, 320]) {
        await t.test("responsive flow at " + width + " px", async s => {
            const page = await open(s, { viewport: { width, height: width === 1440 ? 900 : 820 },
                isMobile: width < 500, hasTouch: width < 500 });
            const folder = join(media, String(width));
            await mkdir(folder, { recursive: true });
            const capture = async file => {
                const fits = await page.evaluate(() => {
                    if (document.documentElement.scrollWidth > innerWidth) return false;
                    const selector = ".wizard button, .wizard a";
                    return [...document.querySelectorAll(selector)].filter(el => el.getClientRects().length)
                        .every(el => el.getBoundingClientRect().left >= 0 && el.getBoundingClientRect().right <= innerWidth);
                });
                assert.equal(fits, true, file + " fits at " + width + " px");
                await page.screenshot({ path: join(folder, file + ".png"), fullPage: true, animations: "disabled" });
            };
            await fill(page, 0, "test@m42.test", capture);
            if (width === 390) {
                const cdp = await page.context().newCDPSession(page);
                const { nodes } = await cdp.send("Accessibility.getFullAXTree");
                assert.ok(nodes.some(node => !node.ignored && node.role?.value === "heading" && node.name?.value === "Revisa tu solicitud"));
                assert.ok(nodes.some(node => !node.ignored && node.role?.value === "checkbox" && node.name?.value.includes("acepto el aviso")
                    && node.properties?.some(property => property.name === "checked" && property.value.value === "false")));
                await cdp.detach();
            }
            await checkbox(page).check();
            await demoChallenge(page).click();
            await send(page).click();
            await receipt(page);
            await capture("05-comprobante");
        });
    }

    await t.test("commercial navigation, services, contact, configurator and gate", async s => {
        const page = await open(s, {}, "/");
        const nav = page.locator("#primaryNav");
        await nav.getByRole("link", { name: "Servicios" }).click();
        await page.locator("#servicios").waitFor();
        await nav.getByRole("link", { name: "Contacto" }).click();
        assert.equal(await page.getByRole("button", { name: "Continuar por WhatsApp" }).isVisible(), true);
        assert.equal(await page.getByRole("link", { name: "Agendar reunión" }).isVisible(), true);
        await page.evaluate(() => {
            window.open = url => { window.fixtureWhatsApp = new URL(url).hostname === "wa.me"; };
        });
        await page.locator("#contactNombre").fill("Contacto de prueba");
        await page.locator("#contactWhatsapp").fill("+56900000000");
        await page.getByRole("button", { name: "Continuar por WhatsApp" }).click();
        assert.equal(await page.evaluate(() => window.fixtureWhatsApp), true);
        await page.goto("/configurador/");
        await page.getByRole("button", { name: /Ver actividades/ }).first().click();
        await page.getByRole("button", { name: /Ocultar actividades/ }).first().waitFor();
        await page.goto("/guia-web/");
        const essentials = page.getByRole("button", { name: "Solo esenciales" });
        if (await essentials.isVisible()) await essentials.click();
        await page.getByRole("button", { name: "Comenzar" }).click();
        await page.getByRole("button", { name: "Comenzar" }).waitFor({ state: "hidden" });
        const off = await startWeb(port + 1, file, false);
        s.after(off.close);
        assert.equal((await fetch(off.origin + "/reuniones/")).status, 404);
        assert.equal((await fetch(off.origin + "/reuniones/config.json")).status, 404);
        assert.doesNotMatch(await (await fetch(off.origin)).text(), /href="\/reuniones\//);
        assert.equal(problems.length, 0, "No script errors or contact data in console");
        assert.ok([...outside].every(value => !value.includes("supabase")), "No connection to a remote Supabase project");
        assert.equal(new URL(fixture.endpoint).pathname, edgePath);
    });
    console.log("Capturas en " + media);
});
