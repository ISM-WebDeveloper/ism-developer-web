'use strict';
initNavigation({picture:name=>'assets/img/'+name+'.webp'});
window.addEventListener('load',()=>{
  for(const img of document.querySelectorAll('img[data-hero-image]')){
    if(!img.hasAttribute('src'))img.src=img.dataset.heroImage;
  }
});
const navSections=Array.from(document.querySelectorAll('#servicios,#proceso,#contacto')).reverse();
const floating=document.querySelector('.floating-whatsapp');
const isHome=Boolean(document.querySelector('#destacados'));
let activeSection;
function updateHeader(){
  floating.hidden=window.scrollY<400;
  if(isHome){
    const section=navSections.find(el=>el.getBoundingClientRect().top<=120);
    if(section===activeSection)return;
    activeSection=section;
    for(const a of document.querySelectorAll('[data-nav]')){
      if(a.dataset.nav===(section?.id||'inicio'))a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
}
updateHeader();
window.addEventListener('scroll',updateHeader,{passive:true});
function historicLinks(){
  if(!isHome)return;
  if(['#sobre-mi','#productos','#madurez-digital','#herramientas','#faq'].includes(location.hash)){
    location.replace('empresa.html'+location.hash);
  }
}
historicLinks();
window.addEventListener('hashchange',historicLinks);

const contactForm=document.getElementById('contactForm');
if(contactForm){
  const serviceSelect=document.getElementById('contactServicio');
  const params=new URLSearchParams(location.search);
  const requested=params.get('producto')||params.get('servicio');
  // Keep legacy hours and operations inquiries separate from the full platform.
  const historic=new Map([['ism-project','Gestión de horas y proyectos'],['tool-service-hours','Gestión de horas y proyectos'],['ism-control','Control operativo'],['ism-gestion-control','Control operativo']]);
  if(historic.has(requested)){
    const option=new Option(historic.get(requested));
    option.dataset.ids=requested;
    serviceSelect.add(option);
  }
  const selected=Array.from(serviceSelect.options).find(o=>o.dataset.ids?.split(' ').includes(requested));
  if(selected){
    selected.selected=true;
    window.trackEvent?.('product_interest_prefilled',{event_category:'conversion',product_interest:requested,section:'contacto'});
  }
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const nombre = formData.get("nombre")?.trim();
    const empresa = formData.get("empresa")?.trim() || "No indicado";
    const whatsapp = formData.get("whatsapp")?.trim();
    const servicio = formData.get("servicio")?.trim();
    const mensaje = formData.get("mensaje")?.trim() || "Quiero conversar mi idea con más detalle.";
    const whatsappText = [
      "Hola, Ignacio. Quiero conversar un proyecto con ISM Developer.",
      "",
      `Nombre: ${nombre}`,
      `Empresa o negocio: ${empresa}`,
      `WhatsApp: ${whatsapp}`,
      `Solución / servicio de interés: ${servicio}`,
      "",
      `Mensaje: ${mensaje}`
    ].join("\n");
    window.trackEvent?.("contact_form_submit", {
      event_category: "conversion",
      service_interest: servicio,
      product_interest: serviceSelect.selectedOptions[0]?.dataset.ids?.split(" ")[0] || "",
      section: "contacto"
    });
    document.getElementById("contactFormStatus").textContent="Solicitud preparada. Continúa en WhatsApp para enviarla.";
    window.open(
      `https://wa.me/56968374821?text=${encodeURIComponent(whatsappText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}

const configuratorLinks = document.querySelectorAll("[data-configurator-link]");
const configuratorDialog = document.getElementById("serviceConfiguratorDialog");
const configuratorDescription = document.getElementById("serviceConfiguratorDescription");
const configuratorConfirm = configuratorDialog?.querySelector("[data-configurator-confirm]");
const configuratorCancel = configuratorDialog?.querySelector("[data-configurator-cancel]");
let configuratorOriginCard = null;
const closeConfiguratorDialog = () => {
  if (!configuratorDialog?.open) return;
  configuratorDialog.close();
  configuratorOriginCard?.focus();
  configuratorOriginCard = null;
};
configuratorLinks.forEach((card) => {
  card.addEventListener("click", (event) => {
    // Mantiene disponibles abrir en pestaña nueva y otros comportamientos nativos del enlace.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    const destination = card.href;
    const serviceName = card.dataset.serviceName || "el servicio seleccionado";
    if (!configuratorDialog || typeof configuratorDialog.showModal !== "function") {
      const shouldContinue = window.confirm(
        `¿Quieres configurar tu servicio?\n\nServicio seleccionado: ${serviceName}`
      );
      if (!shouldContinue) {
        event.preventDefault();
      }
      return;
    }
    event.preventDefault();
    configuratorOriginCard = card;
    if (configuratorDescription) {
      configuratorDescription.textContent =
        `Abriremos una configuración guiada para “${serviceName}” y conservaremos esta selección.`;
    }
    if (configuratorConfirm) {
      configuratorConfirm.href = destination;
      configuratorConfirm.dataset.serviceName = serviceName;
    }
    configuratorDialog.showModal();
  });
});
configuratorCancel?.addEventListener("click", closeConfiguratorDialog);
configuratorConfirm?.addEventListener("click", () => {
  const serviceName = configuratorConfirm.dataset.serviceName || "Servicio no indicado";
  if (typeof window.trackEvent === "function") {
    window.trackEvent("service_configurator_confirm", {
      event_category: "conversion",
      service_name: serviceName,
      section: "servicios"
    });
  }
});
configuratorDialog?.addEventListener("click", (event) => {
  if (event.target === configuratorDialog) {
    closeConfiguratorDialog();
  }
});
configuratorDialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeConfiguratorDialog();
});
