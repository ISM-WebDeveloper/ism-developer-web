let loading;

function widgetApi(config) {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!loading) {
        loading = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.async = true;
            script.referrerPolicy = "no-referrer";
            script.src = config.demo && location.hostname === "127.0.0.1"
                ? new URL("/fixture-turnstile.js", config.endpoint).href
                : "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
            const fail = () => {
                clearTimeout(timer);
                script.remove();
                reject(new Error("TURNSTILE_UNAVAILABLE"));
            };
            const timer = setTimeout(fail, 8000);
            script.addEventListener("error", fail, { once: true });
            script.addEventListener("load", () => {
                if (!window.turnstile) {
                    fail();
                    return;
                }
                window.turnstile.ready(() => {
                    clearTimeout(timer);
                    resolve(window.turnstile);
                });
            }, { once: true });
            document.head.append(script);
        }).catch(error => {
            loading = undefined;
            throw error;
        });
    }
    return loading;
}

export function createChallenge(config, container, onToken, onStatus) {
    let widget;
    let api;
    let attempt = 0;
    let attached = false;

    function close() {
        attempt++;
        attached = false;
        onToken(null);
        if (widget !== undefined) api.remove(widget);
        widget = undefined;
    }

    async function open() {
        if (attached) return;
        attached = true;
        const current = ++attempt;
        onStatus("Cargando verificación…", false);
        try {
            api = await widgetApi(config);
            if (current !== attempt) return;
            widget = api.render(container, {
                sitekey: config.siteKey,
                action: "ism_meeting_request",
                theme: "dark",
                size: container.clientWidth < 300 ? "compact" : "flexible",
                retry: "never",
                "refresh-expired": "manual",
                "response-field": false,
                callback(token) {
                    if (current !== attempt) return;
                    onToken(token);
                    onStatus("Verificación completada.", false);
                },
                "expired-callback"() {
                    if (current !== attempt) return;
                    onToken(null);
                    onStatus("La verificación venció. Renuévala para continuar.", true);
                },
                "timeout-callback"() {
                    if (current !== attempt) return;
                    onToken(null);
                    onStatus("La verificación tardó demasiado. Vuelve a intentarlo.", true);
                },
                "error-callback"() {
                    if (current !== attempt) return true;
                    onToken(null);
                    onStatus("La verificación no está disponible. Vuelve a intentarlo.", true);
                    return true;
                },
            });
            onStatus("Completa la verificación de seguridad.", false);
        } catch {
            if (current !== attempt) return;
            onStatus("No pudimos cargar la verificación. Vuelve a intentarlo.", true);
        }
    }

    function renew() {
        close();
        void open();
    }

    return { open, close, renew };
}
