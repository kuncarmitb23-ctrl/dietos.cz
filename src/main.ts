/**
 * main.ts
 * Entry point: mounts dynamic content and sets up interactivity
 * (sticky nav state, mobile menu, active section highlighting,
 * scroll-based reveal animations).
 */

import { newsItems, matches, galleryItems } from "./data.js";
import { renderNewsGrid, renderSchedule, renderGallery, renderNextGame, } from "./renderers.js";

/* ---------- 1. Mount dynamic content ---------- */

function mount(selector: string, html: string): void {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = html;
}

function hydrate(): void {
  mount("#newsGrid", renderNewsGrid(newsItems));
  mount("#scheduleList", renderSchedule(matches));
  mount("#galleryGrid", renderGallery(galleryItems));
  mount("#nextGame", renderNextGame(matches));
}

/* ---------- 2. Sticky nav — change background on scroll ---------- */

function setupStickyNav(): void {
  const nav = document.getElementById("nav");
  if (!nav) return;

  const onScroll = (): void => {
    if (window.scrollY > 40) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- 3. Mobile menu toggle ---------- */

function setupMobileMenu(): void {
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("navDrawer");
  if (!toggle || !drawer) return;

  const close = (): void => {
    toggle.classList.remove("is-open");
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.classList.toggle("is-open");
    drawer.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
  });

  // Close when any link is clicked
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", close);
  });
}

/* ---------- 4. Active nav link highlighting via IntersectionObserver ---------- */

function setupActiveNav(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>(".nav__links a[data-nav]");
  if (!links.length) return;

  const sections = Array.from(links)
    .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") || ""))
    .filter((s): s is HTMLElement => Boolean(s));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((link) => {
            const href = link.getAttribute("href");
            link.classList.toggle("is-active", href === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ---------- 5. Scroll-triggered fade-in for sections ---------- */

function setupScrollReveal(): void {
  const targets = document.querySelectorAll<HTMLElement>(
    ".section__head, .schedule, .gallery, .club, .cta__content"
  );

  // Pre-style for reveal
  targets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- 6. Smooth anchor scroll (respects sticky header) ---------- */

function setupSmoothAnchors(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ---------- Bootstrap ---------- */

function init(): void {
  hydrate();
  setupStickyNav();
  setupMobileMenu();
  setupActiveNav();
  setupScrollReveal();
  setupSmoothAnchors();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
