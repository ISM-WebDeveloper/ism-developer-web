// Browser test double. The commercial deployment excludes scripts/ and reuniones/.
(() => {
    let sequence = 0;
    const widgets = new Map();
    window.turnstile = {
        ready(callback) { callback(); },
        render(root, options) {
            if (options.action !== "ism_meeting_request") throw new Error("Unexpected fixture challenge action");
            const id = String(++sequence);
            const button = document.createElement("button");
            button.type = "button";
            button.className = "button secondary";
            button.textContent = "Completar verificación de prueba";
            button.addEventListener("click", () => {
                options.callback("fixture-ok-" + crypto.randomUUID());
                button.disabled = true;
            });
            root.append(button);
            widgets.set(id, { button, options });
            return id;
        },
        remove(id) {
            widgets.get(id)?.button.remove();
            widgets.delete(id);
        },
    };
    window.addEventListener("ism-fixture-challenge-expired", () => {
        for (const { options } of widgets.values()) options["expired-callback"]();
    });
})();
