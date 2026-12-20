(() => {
    const hero = document.getElementById("destacados");
    if (!hero) return;

    const meter = hero.querySelector(".meter");
    const tabs = [...meter.querySelectorAll("[role=tab]")];
    const slides = [...hero.querySelectorAll(".portada")];
    const mobile = window.matchMedia("(max-width: 760px)");
    const orient = () => meter.setAttribute("aria-orientation", mobile.matches ? "horizontal" : "vertical");
    orient();
    mobile.addEventListener("change", orient);

    function prepare(slide) {
        const image = slide.querySelector("[data-hero-image]:not([src])");
        if (image) image.src = image.dataset.heroImage;
    }

    let current = 0;
    function show(index, focus = false) {
        current = (index + slides.length) % slides.length;
        prepare(slides[current]);
        slides.forEach((slide, i) => {
            slide.inert = i !== current;
            tabs[i].tabIndex = i === current ? 0 : -1;
            tabs[i].setAttribute("aria-selected", String(i === current));
        });
        if (focus) tabs[current].focus({ preventScroll: true });
    }

    tabs.forEach((tab, index) => tab.addEventListener("click", () => show(index)));
    meter.addEventListener("keydown", event => {
        const target = {
            ArrowRight: current + 1, ArrowDown: current + 1,
            ArrowLeft: current - 1, ArrowUp: current - 1,
            Home: 0, End: slides.length - 1
        }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        show(target, true);
    });

    let start;
    hero.addEventListener("touchstart", event => {
        start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    hero.addEventListener("touchend", event => {
        if (!start) return;
        const dx = event.changedTouches[0].clientX - start.clientX;
        const dy = event.changedTouches[0].clientY - start.clientY;
        start = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
            show(current - Math.sign(dx));
        }
    }, { passive: true });

    window.addEventListener("load", () => slides.forEach(prepare), { once: true });
})();
