import { addCivilDays, civilLabel, listSlots, MeetingHttpError, monday, readPreviewConfig,
    santiagoDate, sendRequest, slotDescription, slotLabels, validateVisitor, visitorFields } from "./meeting-api.js";
import { createChallenge } from "./meeting-turnstile.js";

const get = id => document.getElementById(id);
const form = get("wizard-form");
const stages = [...form.querySelectorAll(".stage")];
const steps = [...form.querySelectorAll(".steps li")];
const back = get("previous-step");
const next = get("continue-step");
const editButtons = [...form.querySelectorAll("[data-edit]")];
const consent = get("privacy-accepted");
const noticeRetry = get("retry-privacy");
const challengeRetry = get("retry-challenge");
const weekBefore = get("prev-week");
const weekAfter = get("next-week");
const retrySlots = get("retry-slots");
const dayOptions = get("date-options");
const hourOptions = get("hour-options");
const submitLabel = next.querySelector("span");
const scheduleStatus = get("schedule-status");
const errorMessage = get("step-error");
const submitStatus = get("send-status");

let config;
let step = 0;
let editing = false;
let week = monday(santiagoDate());
let slots = [];
let labels = new Map();
let chosenDay;
let selected;
let selectionLabel;
let currentQuery;
let token;
let challenge;
let attempt;
let sending = false;
let closed = false;
let outdatedNotice = false;
let refreshingNotice = false;
let submitUntil = 0;
let scheduleUntil = 0;
let consulting = false;
let slotExpiryTimer;

function showError(message = "") {
    errorMessage.textContent = message;
}

function chosenGoal() {
    return form.querySelector('input[name="goal"]:checked');
}

function updateActions() {
    const paused = Date.now() < submitUntil;
    back.hidden = step === 0;
    back.disabled = sending;
    editButtons.forEach(button => { button.disabled = sending; });
    consent.disabled = outdatedNotice || sending;
    next.disabled = sending || (step === 1 && consulting) || (step === 3 && (paused || closed || outdatedNotice));
    submitLabel.textContent = sending ? "Enviando…" : step === 3 ? "Enviar solicitud"
        : editing ? "Volver a revisión" : "Continuar";
}

function updateWeekNav() {
    const today = santiagoDate();
    const max = monday(addCivilDays(today, config.horizonDays - 1));
    const waiting = Date.now() < scheduleUntil;
    weekBefore.disabled = week <= monday(today) || waiting;
    weekAfter.disabled = week >= max || waiting;
    retrySlots.disabled = waiting;
}

function updateReview() {
    get("review-goal").textContent = chosenGoal().closest("label").querySelector("strong").textContent;
    get("review-slot").textContent = slotDescription(selected, selectionLabel);
    get("review-details").replaceChildren(...Object.values(visitorFields(form)).filter(Boolean).map(value => {
        const row = document.createElement("p");
        row.textContent = value;
        return row;
    }));
    if (!outdatedNotice) {
        get("privacy-text").textContent = config.privacy.text;
        get("privacy-version").textContent = "Versión " + config.privacy.version;
    }
}

function activateStep(index) {
    const direction = index < step ? "back" : "forward";
    if (step === 3 && index !== 3) challenge.close();
    step = index;
    showError();
    stages.forEach((stage, i) => {
        stage.hidden = i !== step;
        stage.dataset.direction = direction;
        steps[i].toggleAttribute("data-complete", i < step);
        if (i === step) steps[i].setAttribute("aria-current", "step");
        else steps[i].removeAttribute("aria-current");
    });
    updateActions();
    stages[step].querySelector("h2").focus();
    if (step === 1) {
        if (selected && selected.start > new Date().toISOString()) week = monday(selected.date);
        void refreshSlots();
    }
    if (step === 3) {
        updateReview();
        void challenge.open();
    }
}

function advance() {
    if (step === 0 && !chosenGoal()) {
        showError("Selecciona un objetivo para continuar.");
        form.querySelector('input[name="goal"]').focus();
        return;
    }
    if (step === 1 && (consulting || !slots.includes(selected) || selected.start <= new Date().toISOString())) {
        showError("Elige un horario disponible para continuar.");
        hourOptions.querySelector("input")?.focus();
        return;
    }
    if (step === 2 && !validateDetails()) return;
    if (editing && selected && chosenGoal()) {
        editing = false;
        activateStep(3);
        return;
    }
    activateStep(step + 1);
}

function validateDetails() {
    const errors = Object.entries(validateVisitor(visitorFields(form)));
    for (const [name, message] of errors) {
        get(name).setAttribute("aria-invalid", String(Boolean(message)));
        get(name + "-error").textContent = message;
    }
    const invalid = errors.find(([, message]) => message);
    if (invalid) {
        showError("Revisa los datos indicados para continuar.");
        get(invalid[0]).focus();
    }
    return !invalid;
}

function option(name, value, text, secondary, checked) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = name;
    input.value = value;
    input.checked = checked;
    label.append(input, text);
    if (secondary) {
        const small = document.createElement("small");
        small.textContent = secondary;
        label.append(small);
    }
    return label;
}

function fillSchedule() {
    const days = [...new Set(slots.map(slot => slot.date))];
    chosenDay = days.includes(chosenDay) ? chosenDay : days[0];
    dayOptions.replaceChildren(...days.map(date => option("day", date,
        civilLabel(date, { weekday: "short" }), civilLabel(date, { day: "numeric", month: "short" }), date === chosenDay)));
    get("dates").hidden = days.length === 0;
    fillHours();
}

function fillHours() {
    const offered = slots.filter(slot => slot.date === chosenDay);
    get("hours").hidden = offered.length === 0;
    if (chosenDay) get("hour-label").textContent = civilLabel(chosenDay, { weekday: "long", day: "numeric", month: "long" });
    hourOptions.replaceChildren(...offered.map(slot => option("hour", slot.start, labels.get(slot.start), "", slot.start === selected?.start)));
}

async function refreshSlots() {
    updateWeekNav();
    if (Date.now() < scheduleUntil) return;
    clearTimeout(slotExpiryTimer);
    currentQuery?.abort();
    const controller = new AbortController();
    currentQuery = controller;
    consulting = true;
    updateActions();
    const timeout = setTimeout(() => controller.abort("timeout"), 8000);
    const requestedWeek = week;
    get("week-label").textContent = civilLabel(week, { day: "numeric", month: "short" }) + " – "
        + civilLabel(addCivilDays(week, 6), { day: "numeric", month: "short", year: "numeric" });
    get("schedule").setAttribute("aria-busy", "true");
    retrySlots.hidden = true;
    slots = [];
    fillSchedule();
    scheduleStatus.textContent = "Consultando horarios disponibles…";
    try {
        const result = await listSlots(config, requestedWeek, controller.signal);
        if (currentQuery !== controller) return;
        slots = result;
        closed = false;
        labels = slotLabels(slots);
        if (selected && monday(selected.date) === requestedWeek) {
            const current = slots.find(slot => slot.start === selected.start);
            if (!current) {
                selected = undefined;
                showError("El horario elegido ya no está disponible. Selecciona otro.");
            } else {
                selected = current;
                chosenDay = current.date;
                selectionLabel = labels.get(current.start);
            }
        }
        fillSchedule();
        scheduleStatus.textContent = slots.length ? "" : "Esta semana no tiene cupos disponibles.";
        if (slots[0]) {
            slotExpiryTimer = setTimeout(() => {
                if (step === 1) void refreshSlots();
            }, Math.max(0, Date.parse(slots[0].start) - Date.now()));
        }
    } catch (error) {
        if (currentQuery !== controller) return;
        if (error.status === 429) {
            const wait = error.retryAfter || 60_000;
            scheduleUntil = Date.now() + wait;
            setTimeout(updateWeekNav, wait);
            scheduleStatus.textContent = "Demasiadas consultas. Podrás volver a consultar cuando termine la espera.";
        } else {
            closed = error.status === 503;
            scheduleStatus.textContent = closed
                ? "La agenda no está disponible en este momento."
                : "No pudimos consultar los horarios. Vuelve a intentarlo.";
        }
        retrySlots.hidden = false;
    } finally {
        clearTimeout(timeout);
        if (currentQuery === controller) {
            consulting = false;
            get("schedule").setAttribute("aria-busy", "false");
            updateWeekNav();
            updateActions();
        }
    }
}

async function refreshPrivacy() {
    if (refreshingNotice) return;
    refreshingNotice = true;
    outdatedNotice = true;
    consent.checked = false;
    updateActions();
    get("privacy-text").textContent = "Consultando el aviso vigente…";
    get("privacy-version").textContent = "";
    noticeRetry.hidden = true;
    try {
        const latest = await readPreviewConfig();
        if (!latest || latest.privacy.version === config.privacy.version) throw new Error("NOTICE_NOT_UPDATED");
        config.privacy = latest.privacy;
        outdatedNotice = false;
        if (step === 3) {
            updateReview();
            consent.disabled = false;
            consent.focus();
            showError("El aviso cambió. Revísalo y vuelve a aceptar para enviar.");
        }
    } catch {
        get("privacy-text").textContent = "El aviso actualizado aún no está disponible.";
        noticeRetry.hidden = false;
        if (step === 3) showError("No pudimos cargar el aviso vigente. Actualízalo antes de volver a enviar.");
    } finally {
        refreshingNotice = false;
        updateActions();
    }
}

function rateMessage(milliseconds) {
    const seconds = Math.ceil(milliseconds / 1000);
    const wait = seconds < 60 ? seconds + " s" : Math.ceil(seconds / 60) + " min";
    return "Alcanzaste el límite de intentos. Vuelve a intentarlo en " + wait + ".";
}

function showReceipt(id) {
    challenge.close();
    form.reset();
    get("review-details").replaceChildren();
    form.hidden = true;
    attempt = undefined;
    selected = undefined;
    get("receipt-id").textContent = "Referencia " + id;
    get("receipt").hidden = false;
    get("receipt-title").focus();
}

function recover(error) {
    const code = error.code;
    if (code === "SLOT_UNAVAILABLE") {
        selected = undefined;
        editing = true;
        activateStep(1);
        showError("Ese horario ya no está disponible. Elige otro. Tus datos siguen guardados aquí.");
    } else if (code === "PRIVACY_VERSION_CHANGED") {
        challenge.renew();
        void refreshPrivacy();
    } else if (code === "CHALLENGE_REQUIRED" || code === "CHALLENGE_FAILED") {
        challenge.renew();
        showError("Renueva la verificación de seguridad y vuelve a enviar.");
    } else if (error.status === 429) {
        const wait = error.retryAfter || 3_600_000;
        submitUntil = Date.now() + wait;
        setTimeout(() => {
            if (step === 3 && Date.now() >= submitUntil) showError();
            updateActions();
        }, wait);
        challenge.renew();
        showError(rateMessage(wait));
    } else if (code === "BOOKING_UNAVAILABLE" && error.status === 503) {
        closed = true;
        editing = true;
        activateStep(1);
        showError("La agenda no está disponible. Vuelve a consultar los horarios más tarde.");
    } else if (code === "IDEMPOTENCY_CONFLICT") {
        attempt = undefined;
        challenge.renew();
        showError("Esta referencia ya se usó con otros datos. Revisa la solicitud antes de volver a enviarla.");
    } else if (!(error instanceof MeetingHttpError) || error.status >= 500) {
        attempt.uncertain = true;
        showError("No pudimos comprobar el envío. Vuelve a intentarlo para recuperar la misma solicitud.");
    } else {
        challenge.renew();
        showError("No se pudo recibir la solicitud. Revisa el horario y los datos antes de volver a intentarlo.");
    }
}

async function submit() {
    if (sending || outdatedNotice || closed || Date.now() < submitUntil) return;
    if (!consent.checked) {
        showError("Lee y acepta el aviso de tratamiento de datos antes de enviar.");
        consent.focus();
        return;
    }
    const { name, email, company, message } = visitorFields(form);
    const payload = {
        goal: chosenGoal().value, name, email, company: company || null, message: message || null,
        slot_start: selected.start, slot_ref: selected.slot_ref,
        privacy_accepted: true, privacy_version: config.privacy.version,
    };
    // The server normalizes the intent independently of the signature and challenge.
    const { slot_ref: reference, ...intent } = payload;
    const fingerprint = JSON.stringify(intent);
    const exactRetry = attempt?.fingerprint === fingerprint && attempt.uncertain;
    if (!exactRetry && selected.start <= new Date().toISOString()) {
        recover(new MeetingHttpError(409, "SLOT_UNAVAILABLE"));
        return;
    }
    if (!token && !exactRetry) {
        showError("Completa la verificación de seguridad antes de enviar.");
        if (!challengeRetry.hidden) challengeRetry.focus();
        return;
    }
    if (attempt?.fingerprint !== fingerprint) attempt = { fingerprint, key: crypto.randomUUID(), uncertain: false };
    const currentToken = token;
    token = null;
    sending = true;
    submitStatus.textContent = "Enviando solicitud…";
    showError();
    updateActions();
    try {
        const id = await sendRequest(config, { ...payload, slot_ref: reference,
            idempotency_key: attempt.key, turnstile_token: currentToken || undefined });
        showReceipt(id);
    } catch (error) {
        recover(error);
    } finally {
        sending = false;
        submitStatus.textContent = "";
        updateActions();
    }
}

async function initialize() {
    window.lucide?.createIcons();
    config = await readPreviewConfig().catch(() => null);
    if (!config) {
        get("initial-status").textContent = "La agenda no está disponible en este momento.";
        return;
    }
    get("demo-note").hidden = !config.demo;
    challenge = createChallenge(config, get("challenge"), value => { token = value; }, (message, renewable) => {
        get("challenge-status").textContent = message;
        challengeRetry.hidden = !renewable;
    });
    get("initial-status").hidden = true;
    form.hidden = false;
    updateActions();
    form.addEventListener("submit", event => {
        event.preventDefault();
        if (step === 3) void submit();
        else advance();
    });
    back.addEventListener("click", () => { editing = false; activateStep(step - 1); });
    editButtons.forEach(button => button.addEventListener("click", () => {
        editing = true;
        activateStep(Number(button.dataset.edit));
    }));
    const changeWeek = days => {
        showError();
        selected = undefined;
        week = addCivilDays(week, days);
        void refreshSlots();
    };
    weekBefore.addEventListener("click", () => changeWeek(-7));
    weekAfter.addEventListener("click", () => changeWeek(7));
    retrySlots.addEventListener("click", () => void refreshSlots());
    dayOptions.addEventListener("change", event => {
        chosenDay = event.target.value;
        selected = selected?.date === chosenDay ? selected : undefined;
        showError();
        fillHours();
    });
    hourOptions.addEventListener("change", event => {
        selected = slots.find(slot => slot.start === event.target.value);
        selectionLabel = selected && labels.get(selected.start);
        showError();
    });
    stages[0].addEventListener("change", () => showError());
    stages[2].addEventListener("input", event => {
        event.target.removeAttribute("aria-invalid");
        get(event.target.id + "-error").textContent = "";
    });
    consent.addEventListener("change", () => showError());
    challengeRetry.addEventListener("click", () => challenge.renew());
    noticeRetry.addEventListener("click", () => void refreshPrivacy());
}

void initialize();
