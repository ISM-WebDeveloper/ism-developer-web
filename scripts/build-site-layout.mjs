import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const postcss = require("../apps/configurador-servicios/node_modules/postcss");

// Share the home navigation, floating contact and footer rules in cascade order.
// Loading the entire home stylesheet would restyle the content of each page.
function sharedStyles(read) {
    const shared = [];
    for (const name of ["style", "accessibility", "portal", "mobile-layout", "hero-carousel"]) {
        const css = postcss.parse(read("assets/css/" + name + ".css"));
        css.walkRules(rule => {
            const selectors = rule.selectors.filter(selector =>
                /^(?:\.nav(?:bar|-)|\.premium-(?:navbar|footer)|\.footer-|\.floating-whatsapp|\.sr-only|\.scrolled \.nav-|\.sol-(?:head|grid|foot)|#(?:navSolutions|navPortal|primaryNav)|html:not\(\.motion-reduced\) (?:#navSolutions|\[aria-controls="navSolutions"))/.test(selector)
            );
            if (!selectors.length) return rule.remove();
            rule.selectors = selectors.map(s => s.startsWith(".nav-group") ? ":where(.premium-navbar) " + s : s);
        });
        css.walkAtRules(rule => {
            if (!["media", "starting-style", "supports"].includes(rule.name)) rule.remove();
        });
        shared.push(css.toString());
    }
    return shared.join("\n");
}

export function buildSiteLayout({ root, html, versions, output, transform }) {
    const read = file => fs.readFileSync(path.join(root, file), "utf8");
    const stylesheet = "assets/css/site-layout.min.css";
    const code = read("assets/css/site-layout.css") + "\n" + sharedStyles(read);
    output(stylesheet, transform({ filename: stylesheet, code: Buffer.from(code), minify: true }).code);

    // The home page is the single source for shared blocks. Publish static HTML
    // so links are usable before JavaScript loads and resolvable at any depth.
    const absolute = block => block.replace(/\b(href|src)="(?![a-z]+:|\/)/gi, '$1="/');
    const nav = absolute(html.match(/<nav class="navbar premium-navbar"[\s\S]*?<\/nav>/)[0]);
    const whatsapp = html.match(/<a class="floating-whatsapp"[\s\S]*?<\/a>/)[0];
    const footer = whatsapp + "\n" + absolute(html.match(/<footer class="footer premium-footer"[\s\S]*?<\/footer>/)[0]);
    const header = '<header class="site-top">\n' + nav + '\n</header>';
    const versioned = file => "/" + file + "?v=" + versions.get(file);
    const sharedResources = [
        '<link rel="stylesheet" href="' + versioned(stylesheet) + '">',
        '<script src="' + versioned("assets/js/navigation.min.js") + '" defer></script>'
    ].join("\n");

    const pages = [
        "privacidad.html", "portafolio.html", "guia-web/index.html", "404.html",
        "reuniones/index.html", "configurador/index.html", "apps/configurador-servicios/index.html",
        "soluciones/index.html",
        ...fs.readdirSync(path.join(root, "soluciones"), { withFileTypes: true })
            .filter(entry => entry.isDirectory())
            .map(entry => "soluciones/" + entry.name + "/index.html")
    ];
    for (const file of pages) {
        let page = read(file);
        const hasTerms = page.includes("ficha-solucion.css") || file === "portafolio.html"
            || file === "configurador/index.html" || file === "apps/configurador-servicios/index.html";
        const resources = hasTerms ? [
            sharedResources,
            '<link rel="stylesheet" href="' + versioned("assets/css/system-terms.min.css") + '">',
            '<script src="' + versioned("assets/js/system-terms.min.js") + '" defer></script>'
        ].join("\n") : sharedResources;
        for (const [name, block] of Object.entries({ resources, header, footer })) {
            const start = "<!-- site:" + name + " -->";
            const end = "<!-- /site:" + name + " -->";
            const from = page.indexOf(start);
            const to = page.indexOf(end);
            if (from < 0 || to < from) throw new Error(file + " missing " + start);
            page = page.slice(0, from + start.length) + "\n" + block + "\n" + page.slice(to);
        }
        page = page.replace(/assets\/js\/privacy-consent(?:\.min)?\.js\?v=[\w.]+/, versioned("assets/js/privacy-consent.min.js").slice(1));
        output(file, page);
    }
}
