import fs from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { buildSiteLayout } from "./build-site-layout.mjs";
import { minify } from "../apps/configurador-servicios/node_modules/rolldown/dist/utils-index.mjs";

// Reuse the configurator's locked toolchain; install it with npm run configurator:install.
const require = createRequire(import.meta.url);
const { transform } = require("../apps/configurador-servicios/node_modules/lightningcss");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const css = ["style", "premium-motion", "privacy-consent", "accessibility", "portal", "mobile-layout", "hero-carousel", "system-terms"];
const js = ["script", "navigation", "reveal-compat", "privacy-consent", "analytics", "accessibility", "hero-carousel", "system-terms"];
let count = 0;
// Immutable assets need distinct URLs even after a rollback.
const versions = new Map();

function output(relative, data) {
    const destination = path.join(root, relative);
    const bytes = Buffer.from(data);
    if (/^assets\/(?:css|js)\/(?:style|portal|script|hero-carousel|navigation|privacy-consent|site-layout|system-terms)\.min\./.test(relative)) {
        versions.set(relative, createHash("sha256").update(bytes).digest("hex").slice(0, 12));
    }
    if (check) {
        if (!fs.existsSync(destination) || !fs.readFileSync(destination).equals(bytes)) {
            throw new Error(relative + " is missing or stale. Run npm run build:assets.");
        }
    } else if (!fs.existsSync(destination) || !fs.readFileSync(destination).equals(bytes)) {
        fs.writeFileSync(destination, bytes);
    }
    count++;
}

let html = fs.readFileSync(path.join(root, "src/index.home.html"), "utf8");
for (const name of css) {
    const relative = "assets/css/" + name + ".css";
    const code = fs.readFileSync(path.join(root, relative));
    // Keep the navigation within the home CSS budget. Only omit unused classes
    // from the former static configurator preview, never the embedded app.
    const previewClasses = name === "style"
        ? code.toString().match(/configurator-(?:cta|preview)-[a-z-]+/g) ?? []
        : [];
    const result = transform({
        filename: relative,
        code,
        unusedSymbols: [...new Set(previewClasses)].filter(name => !html.includes(name)),
        minify: true,
        targets: { chrome: 109 << 16, firefox: 115 << 16, safari: 16 << 16 },
        errorRecovery: false,
    });
    if (result.warnings.length) throw new Error(JSON.stringify(result.warnings));
    output("assets/css/" + name + ".min.css", result.code);
}
for (const name of js) {
    const relative = "assets/js/" + name + ".js";
    const result = await minify(relative, fs.readFileSync(path.join(root, relative), "utf8"), {
        // Preserve expressions/control flow and top-level identifiers in classic scripts.
        compress: false,
        mangle: { toplevel: false },
    });
    if (result.errors.length) throw new Error(JSON.stringify(result.errors));
    output("assets/js/" + name + ".min.js", result.code);
}

for (const [ext, names] of [["css", css], ["js", js]]) {
    for (const name of names) {
        const asset = `assets/${ext}/${name}.min.${ext}`;
        html = html.replace(
            new RegExp(`assets/${ext}/${name}\\.${ext}\\?v=[^" ]+`, "g"),
            `${asset}?v=${versions.get(asset) ?? "3.0.41"}`,
        );
    }
}
html = html.replace(
    'rel="shortcut icon" href="/ism-favicon-v4.ico"',
    'rel="shortcut icon" type="image/png" href="/assets/img/ism-favicon-v4-32.png"',
);

// Only remove leading indentation outside whitespace-sensitive elements.
let sensitive = false;
html = html.split("\n").map((line) => {
    if (/<(?:script|pre|textarea|style)\b/i.test(line)) sensitive = true;
    const result = sensitive ? line : line.trimStart();
    if (/<\/(?:script|pre|textarea|style)>/i.test(line)) sensitive = false;
    return result;
}).join("\n");
output("index.html", html);
buildSiteLayout({ root, html, versions, output, transform });

console.log((check ? "Verified " : "Generated ") + count + " deterministic home assets.");
