(() => {
  const terms = {
    APM: ["Monitoreo del rendimiento de aplicaciones", "Detecta errores y mide cuánto tardan en responder las aplicaciones."],
    ITIM: ["Monitoreo de infraestructura de TI", "Vigila servidores, memoria y almacenamiento para anticipar fallas."],
    BDR: ["Respaldo y recuperación ante desastres", "Guarda copias de los datos y permite restaurarlos después de una falla."],
    IAM: ["Gestión de identidades y accesos", "Verifica quién inicia sesión y qué acciones puede realizar."],
    VM: ["Gestión de vulnerabilidades", "Identifica debilidades de seguridad y prioriza su corrección."],
    ITSM: ["Gestión de servicios de TI", "Organiza las solicitudes de soporte y da seguimiento a cada incidente."],
    CRM: ["Gestión de relaciones con clientes", "Reúne contactos, conversaciones y oportunidades de venta."],
    PMS: ["Gestión de proyectos", "Organiza tareas, responsables y plazos para seguir cada entrega."],
    PSA: ["Automatización de servicios profesionales", "Coordina recursos y actividades desde la propuesta hasta el cobro."],
    DMS: ["Gestión documental electrónica", "Organiza archivos y conserva el historial de versiones y revisiones."],
    IMS: ["Gestión de inventarios", "Registra entradas y salidas para conocer las existencias disponibles."],
    WMS: ["Gestión de bodegas", "Coordina la recepción, ubicación y despacho de productos en cada bodega."],
    PM: ["Gestión de la práctica profesional", "Organiza las prestaciones, los horarios y las zonas de atención del profesional."],
    ARS: ["Agenda y reserva de horas", "Muestra los horarios disponibles y permite solicitar una cita en línea."],
    CPQ: ["Configuración, precios y cotización", "Calcula el valor de una propuesta según las opciones y cantidades elegidas."],
    GSS: ["Sistema de venta guiada", "Recomienda productos o servicios a partir de las respuestas del cliente."],
    PIM: ["Gestión de información de productos", "Centraliza las descripciones, imágenes y variantes del catálogo."],
    CMS: ["Gestión de contenidos", "Permite editar y publicar textos e imágenes de un sitio web."],
    SaaS: ["Software como servicio", "Permite usar el sistema en la nube mediante una suscripción."],
    ERP: ["Planificación de recursos empresariales", "Conecta áreas como compras, inventario y finanzas en un mismo sistema."],
    BI: ["Inteligencia de negocios", "Convierte datos en indicadores e informes para tomar decisiones."]
  };

  let active, timer;
  function close() {
    clearTimeout(timer);
    if (active) active.tip.hidden = true;
    active = null;
  }

  function leave() {
    timer = setTimeout(close, 150);
  }

  function show(trigger, tip) {
    close();
    active = { trigger, tip };
    tip.hidden = false;
    const rect = trigger.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const left = Math.max(10, Math.min(x - tip.offsetWidth / 2, innerWidth - tip.offsetWidth - 10));
    const above = rect.top - tip.offsetHeight - 10;
    tip.style.left = left + "px";
    tip.style.top = (above >= 10 ? above : Math.min(rect.bottom + 10, innerHeight - tip.offsetHeight - 10)) + "px";
  }

  // Las fichas y las capacidades recortan su contenido. La etiqueta vive fuera de esos contenedores.
  function tooltip(codes) {
    const id = "ism-tip-" + codes.join("-");
    let tip = document.getElementById(id);
    if (tip) return tip;
    tip = document.createElement("div");
    tip.id = id;
    tip.className = "ism-tip";
    tip.hidden = true;
    tip.setAttribute("role", "tooltip");
    for (const code of codes) {
      const row = document.createElement("div");
      const title = document.createElement("strong");
      const tag = document.createElement("b");
      tag.textContent = code;
      title.append(tag, " ", terms[code][0]);
      row.append(title, terms[code][1]);
      tip.append(row);
    }
    tip.onpointerenter = () => clearTimeout(timer);
    tip.onpointerleave = leave;
    document.body.append(tip);
    return tip;
  }

  function bind(trigger, codes, hoverTarget = trigger) {
    const tip = tooltip(codes);
    trigger.setAttribute("aria-describedby", tip.id);
    hoverTarget.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") show(trigger, tip);
    });
    hoverTarget.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse" && active?.trigger === trigger) leave();
    });
    trigger.addEventListener("focus", () => {
      if (trigger.matches(":focus-visible")) show(trigger, tip);
    });
    trigger.addEventListener("blur", () => {
      if (active?.trigger === trigger) close();
    });
    trigger.addEventListener("click", e => {
      if (trigger.tagName === "A" || (e.pointerType === "touch" && active?.trigger === trigger)) close();
      else show(trigger, tip);
    });
  }

  const code = "\\b(?:" + Object.keys(terms).join("|") + ")\\b";
  const groups = new RegExp(code + "(?:\\s*\\+\\s*" + code + ")*", "g");
  function enhance(element) {
    for (const node of [...element.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const text = node.data;
      let start = 0;
      const parts = [];
      for (const match of text.matchAll(groups)) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "ism-term";
        button.textContent = match[0];
        bind(button, match[0].split(/\s*\+\s*/));
        parts.push(text.slice(start, match.index), button);
        start = match.index + match[0].length;
      }
      if (start) node.replaceWith(...parts, text.slice(start));
    }
  }

  document.querySelectorAll(".overview figcaption strong, .scope p, .contract-options h3").forEach(enhance);
  // El enlace sigue llevando a las modalidades de contratación.
  document.querySelectorAll(".contract-link abbr").forEach(term => bind(term.closest("a"), ["SaaS"], term));

  // Solo se observan los bloques que regeneran las clasificaciones al cambiar de selección.
  function watch(root, selector) {
    const container = document.querySelector(root);
    if (!container) return;
    const update = () => {
      if (active && !active.trigger.isConnected) close();
      container.querySelectorAll(selector).forEach(enhance);
    };
    update();
    new MutationObserver(update).observe(container, { childList: true, subtree: true });
  }
  watch("#capabilityPanel", ".cap-systems small");
  watch("#technicalGrid", "li");
  watch("#commercialCapabilities", "li");
  watch("#root", ".ibm-area-group__header p, .ibm-activity-title > span:first-child, .ism-summary-activity > div > span, .ism-export-review__activity > div > span");

  document.addEventListener("keydown", event => {
    if (active && event.key === "Escape") {
      event.stopPropagation();
      close();
    }
  }, true);
  document.addEventListener("pointerdown", event => {
    if (active && !active.trigger.contains(event.target) && !active.tip.contains(event.target)) close();
  }, true);
  window.addEventListener("resize", close);
  window.addEventListener("scroll", e => {
    if (active && e.target !== active.tip) close();
  }, true);
})();
