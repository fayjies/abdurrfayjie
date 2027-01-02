// src/scripts/scroll.ts
// Scrolling itself is native: CSS `scroll-behavior` + ordinary anchor links.

declare global {
    interface Window {
        __navState?: { mode: "scroll" | "pinned"; key: string | null };
        __activeJourneyTab?: string | null;
    }
}

const $ = <T extends Element = HTMLElement>(sel: string) =>
    document.querySelector<T>(sel);

/* ── Home link: scroll up instead of reloading the home page ── */
document.querySelectorAll<HTMLAnchorElement>('a[href="/"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
        if (location.pathname !== "/" || newTab) return;
        e.preventDefault();
        history.pushState(null, "", "/");
        window.scrollTo({ top: 0 }); // smoothness comes from CSS
    });
});

/* ── Highlight the current nav link ── */
const navLinks = document.querySelectorAll<HTMLAnchorElement>(
    "#header-nav a, #mobile-nav a",
);

function currentSection() {
    const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 80;
    if (atBottom) return "#contact";

    let current = "";
    for (const id of ["research", "journey", "biography", "contact"]) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.45) {
            current = `#${id}`;
        }
    }
    return current;
}

function updateNav() {
    if (window.__navState?.mode === "pinned") return;

    const path = location.pathname.replace(/(.)\/$/, "$1");
    const section = path === "/" ? currentSection() : "";
    const journeyShowsPublications =
        section === "#journey" && window.__activeJourneyTab === "publications";

    navLinks.forEach((link) => {
        const active =
            path === "/"
                ? journeyShowsPublications
                    ? link.dataset.journeyTab === "publications"
                    : !link.dataset.journeyTab &&
                      link.pathname === "/" &&
                      link.hash === section
                : path === "/research" || path.startsWith("/research/")
                  ? link.pathname === "/" && link.hash === "#research"
                  : path === "/publications" ||
                      path.startsWith("/publications/")
                    ? link.dataset.journeyTab === "publications"
                    : link.pathname !== "/" && path.startsWith(link.pathname);

        if (active) {
            if (link.getAttribute("aria-current") !== "page") {
                link.setAttribute("aria-current", "page");
            }
        } else if (link.hasAttribute("aria-current")) {
            link.removeAttribute("aria-current");
        }
    });
}

/* ── Hero-to-biography connector (home page only) ── */
const hero = $("#hero-section");
const svg = $<SVGSVGElement>("#photo-connector-svg");
const line = $<SVGPathElement>("#connector-line");
const dot = $<SVGCircleElement>("#connector-dot");
const anchor = $("#photo-anchor");
const bioPhoto = $("#bio-photo-container");
const bio = $("#biography");

function updateConnector() {
    if (!hero || !svg || !line || !dot || !anchor || !bioPhoto || !bio) return;

    const base = hero.getBoundingClientRect();
    const from = anchor.getBoundingClientRect();
    const to = bioPhoto.getBoundingClientRect();

    const x1 = from.left - base.left + from.width / 2;
    const y1 = from.top - base.top - 12;
    const x2 = to.left - base.left + to.width / 2 - 40;
    const y2 = to.top - base.top + 20;

    svg.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
    line.setAttribute(
        "d",
        `M ${x1} ${y1} Q ${(x1 + x2) / 2 - 100} ${(y1 + y2) / 2} ${x2} ${y2}`,
    );

    const end = bio.getBoundingClientRect().top + scrollY - 64;
    const progress = end > 0 ? Math.min(Math.max(scrollY / end, 0), 1) : 0;
    const nearBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 100;

    const length = line.getTotalLength();
    line.style.strokeDasharray = `${length}`;
    line.style.strokeDashoffset = `${length * (1 - progress)}`;
    line.style.opacity = nearBottom ? "0" : "1";

    const showDot = progress > 0.02 && progress < 0.99 && !nearBottom;
    dot.style.opacity = showDot ? "1" : "0";
    if (showDot) {
        const point = line.getPointAtLength(length * progress);
        dot.setAttribute("cx", `${point.x}`);
        dot.setAttribute("cy", `${point.y}`);
    }
}

/* ── Mobile menu ── */
const menuBtn = $("#mobile-menu-btn");
const drawer = $("#mobile-menu-drawer");

function setMenu(open: boolean) {
    menuBtn?.setAttribute("aria-expanded", String(open));
    drawer?.classList.toggle("opacity-0", !open);
    drawer?.toggleAttribute("inert", !open);
    document.body.style.overflow = open ? "hidden" : "";
}

menuBtn?.addEventListener("click", () =>
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true"),
);
drawer?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false)),
);

/* ── One update loop ── */
function update() {
    updateNav();
    updateConnector();
}

addEventListener("scroll", update, { passive: true });
// Fires once on start, then whenever layout changes (resize, images, fonts)
new ResizeObserver(update).observe(document.body);
addEventListener("resize", update);