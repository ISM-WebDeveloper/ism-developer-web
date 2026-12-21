// NAVBAR PREMIUM
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
let openNavButton;
function closeNavPanel() {
  if (!openNavButton) return;
  openNavButton.setAttribute("aria-expanded", "false");
  openNavButton.nextElementSibling.hidden = true;
  openNavButton = null;
}
primaryNav?.querySelectorAll(".nav-group > button").forEach((button) => {
  button.addEventListener("click", () => {
    const opening = openNavButton !== button;
    closeNavPanel();
    if (!opening) return;
    openNavButton = button;
    button.setAttribute("aria-expanded", "true");
    button.nextElementSibling.hidden = false;
    clearNavbarHideTimer();
    if (window.innerWidth <= 1024) primaryNav.scrollTop = button.parentElement.offsetTop - 8;
  });
});
document.addEventListener("click", (event) => {
  if (openNavButton && !openNavButton.parentElement.contains(event.target)) closeNavPanel();
  if (navbar?.classList.contains("menu-open") && !event.composedPath().includes(navbar)) navToggle.click();
});
navbar?.addEventListener("focusout", (event) => {
  if (openNavButton && event.relatedTarget && !openNavButton.parentElement.contains(event.relatedTarget)) {
    closeNavPanel();
  }
});
let navbarHideTimer;
const setNavigationOpen = (isOpen) => {
  if (!navbar || !navToggle) return;
  if (!isOpen) closeNavPanel();
  navbar.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú principal" : "Abrir menú principal");
  navToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
  if (window.lucide) {
    lucide.createIcons();
  }
  if (isOpen) {
    if (typeof clearNavbarHideTimer === "function") clearNavbarHideTimer();
    navbar.classList.remove("nav-hidden");
  } else if (navbar.classList.contains("scrolled") && typeof scheduleNavbarHide === "function") {
    scheduleNavbarHide();
  }
};
navToggle?.addEventListener("click", () => {
  setNavigationOpen(!navbar?.classList.contains("menu-open"));
});
primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (openNavButton) openNavButton.focus();
    setNavigationOpen(false);
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 1024) {
    setNavigationOpen(false);
  }
});
const NAVBAR_IDLE_HIDE_DELAY = 3000;
const NAVBAR_SCROLL_THRESHOLD = 60;
let navbarRevealFrame;

const clearNavbarHideTimer = () => {
  clearTimeout(navbarHideTimer);
  navbarHideTimer = undefined;
};

const scheduleNavbarHide = () => {
  clearNavbarHideTimer();
  if (!navbar || window.innerWidth <= 600 || window.scrollY <= NAVBAR_SCROLL_THRESHOLD) return;
  if (navbar.classList.contains("menu-open") || openNavButton) return;

  navbarHideTimer = window.setTimeout(() => {
    if (window.scrollY > NAVBAR_SCROLL_THRESHOLD && !navbar.classList.contains("menu-open")) {
      navbar.classList.add("nav-hidden");
    }
  }, NAVBAR_IDLE_HIDE_DELAY);
};

const revealFloatingNavbar = () => {
  if (!navbar) return;
  const enteringFloatingMode = !navbar.classList.contains("scrolled");

  if (enteringFloatingMode) {
    navbar.classList.add("scrolled", "nav-hidden");
    cancelAnimationFrame(navbarRevealFrame);
    navbarRevealFrame = requestAnimationFrame(() => {
      navbarRevealFrame = requestAnimationFrame(() => {
        navbar.classList.remove("nav-hidden");
        scheduleNavbarHide();
      });
    });
    return;
  }

  navbar.classList.remove("nav-hidden");
  scheduleNavbarHide();
};

const updateFloatingNavbar = () => {
  if (!navbar) return;

  if (window.innerWidth <= 600) {
    cancelAnimationFrame(navbarRevealFrame);
    clearNavbarHideTimer();
    navbar.classList.remove("scrolled", "nav-hidden");
    return;
  }

  if (window.scrollY <= NAVBAR_SCROLL_THRESHOLD) {
    cancelAnimationFrame(navbarRevealFrame);
    clearNavbarHideTimer();
    navbar.classList.remove("scrolled", "nav-hidden");
    return;
  }

  revealFloatingNavbar();
};

window.addEventListener("scroll", updateFloatingNavbar, { passive: true });
window.addEventListener("resize", updateFloatingNavbar, { passive: true });
navbar?.addEventListener("mouseenter", () => {
  if (!navbar.classList.contains("scrolled")) return;
  clearNavbarHideTimer();
  navbar.classList.remove("nav-hidden");
});
navbar?.addEventListener("mouseleave", () => {
  if (navbar.classList.contains("scrolled")) scheduleNavbarHide();
});
navbar?.addEventListener("focusin", () => {
  if (!navbar.classList.contains("scrolled")) return;
  clearNavbarHideTimer();
  navbar.classList.remove("nav-hidden");
});
navbar?.addEventListener("focusout", (event) => {
  if (!navbar.contains(event.relatedTarget) && navbar.classList.contains("scrolled")) {
    scheduleNavbarHide();
  }
});
updateFloatingNavbar();
if (window.lucide) lucide.createIcons();
