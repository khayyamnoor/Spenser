/* ============================================================
   Reusable scroll-animation helpers (GSAP + ScrollTrigger).

   Rules baked in:
   - Animate ONLY transform / opacity / filter.
   - Scrubbed animations use scrub:1 (never `true`).
   - will-change is set on start and removed on complete.
   - prefers-reduced-motion is a REAL path: every helper jumps the
     element to its final visible state and skips the animation.
   Uses GSAP's free ScrollTrigger only — no premium SplitText.
   ============================================================ */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE = "power3.out";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const resolve = (t) =>
  typeof t === "string" ? document.querySelector(t) : t;
const toArray = (t) => {
  if (!t) return [];
  if (typeof t === "string") return Array.from(document.querySelectorAll(t));
  if (t instanceof Element) return [t];
  return Array.from(t);
};
const setWill = (els, v) =>
  els.forEach((e) => e && (e.style.willChange = v));

/* ------------------------------------------------------------------ */
/* fadeUp — heading / block reveal on enter (once)                    */
export function fadeUp(target, opts = {}) {
  const el = resolve(target);
  if (!el) return;
  if (prefersReducedMotion()) {
    gsap.set(el, { autoAlpha: 1, y: 0 });
    return;
  }
  return gsap.fromTo(
    el,
    { autoAlpha: 0, y: opts.y ?? 24 },
    {
      autoAlpha: 1,
      y: 0,
      duration: opts.duration ?? 0.9,
      ease: opts.ease ?? EASE,
      delay: opts.delay ?? 0,
      scrollTrigger: {
        trigger: opts.triggerEl ?? el,
        start: opts.start ?? "top 80%",
        once: true,
      },
      onStart: () => setWill([el], "transform, opacity"),
      onComplete: () => setWill([el], "auto"),
    }
  );
}

/* ------------------------------------------------------------------ */
/* blurReveal — card/grid reveal: blur(12px)+y+scale -> clean         */
/* NOTE: cap callers to <= 8 blurred elements per trigger.            */
export function blurReveal(targets, opts = {}) {
  const els = toArray(targets);
  if (!els.length) return;
  if (prefersReducedMotion()) {
    gsap.set(els, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" });
    els.forEach((e) => (e.style.filter = "none"));
    return;
  }
  return gsap.fromTo(
    els,
    { autoAlpha: 0, y: 24, scale: 0.98, filter: "blur(12px)" },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: opts.duration ?? 0.9,
      ease: opts.ease ?? EASE,
      stagger: opts.stagger ?? 0.08,
      scrollTrigger: {
        trigger: opts.triggerEl ?? els[0],
        start: opts.start ?? "top 80%",
        once: true,
      },
      onStart: () => setWill(els, "transform, opacity, filter"),
      onComplete: () => {
        setWill(els, "auto");
        // drop the filter entirely so no idle paint cost remains
        els.forEach((e) => (e.style.filter = "none"));
      },
    }
  );
}

/* ------------------------------------------------------------------ */
/* splitTextReveal — per-LINE mask reveal, compositor-only.           */
/* Expects markup: <el> ... <span class="w"><span>word</span></span> */
/* Words on the same visual line share timing (grouped by offsetTop). */
export function splitTextReveal(target, opts = {}) {
  const el = resolve(target);
  if (!el) return;
  const inners = Array.from(el.querySelectorAll(".w > span"));
  if (!inners.length) return;
  if (prefersReducedMotion()) {
    gsap.set(inners, { yPercent: 0, autoAlpha: 1 });
    return;
  }
  // group inners into lines by their parent's vertical offset
  const lines = new Map();
  inners.forEach((inner) => {
    const top = inner.parentElement.offsetTop;
    if (!lines.has(top)) lines.set(top, []);
    lines.get(top).push(inner);
  });
  const lineGroups = Array.from(lines.values());

  gsap.set(inners, { yPercent: 115, autoAlpha: 0 });
  setWill(inners, "transform, opacity");

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: el,
      start: opts.start ?? "top 85%",
      once: true,
    },
    onComplete: () => setWill(inners, "auto"),
  });
  lineGroups.forEach((line, i) => {
    tl.to(
      line,
      { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "power4.out" },
      i * (opts.stagger ?? 0.06)
    );
  });
  return tl;
}

/* ------------------------------------------------------------------ */
/* countUp — number ticks up once on enter                            */
export function countUp(target, opts = {}) {
  const el = resolve(target);
  if (!el) return;
  const end = opts.end ?? parseFloat(el.dataset.count ?? el.textContent) ?? 0;
  const format = opts.format ?? ((v) => Math.round(v).toLocaleString());
  if (prefersReducedMotion()) {
    el.textContent = format(end);
    return;
  }
  const obj = { v: opts.start ?? 0 };
  return gsap.to(obj, {
    v: end,
    duration: opts.duration ?? 1.6,
    ease: "power2.out",
    scrollTrigger: {
      trigger: el,
      start: opts.start ?? "top 85%",
      once: true,
    },
    onUpdate: () => (el.textContent = format(obj.v)),
  });
}

/* ------------------------------------------------------------------ */
/* parallax — scrubbed y drift (transform only). Halved < 768px.      */
export function parallax(target, opts = {}) {
  const el = resolve(target);
  if (!el) return;
  if (prefersReducedMotion()) return;
  const base = opts.distance ?? 80;
  const dist = window.innerWidth < 768 ? base / 2 : base;
  return gsap.fromTo(
    el,
    { y: -dist / 2 },
    {
      y: dist / 2,
      ease: "none",
      scrollTrigger: {
        trigger: opts.triggerEl ?? el,
        start: "top bottom",
        end: "bottom top",
        scrub: opts.scrub ?? 1,
        invalidateOnRefresh: true,
      },
    }
  );
}

/* ------------------------------------------------------------------ */
/* pinHorizontal — pin a section, scroll a track sideways. Desktop.   */
export function pinHorizontal(container, track, opts = {}) {
  const c = resolve(container);
  const t = resolve(track);
  if (!c || !t) return;
  if (prefersReducedMotion() || window.innerWidth < 768) return;
  const distance = () => t.scrollWidth - c.offsetWidth;
  return gsap.to(t, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: c,
      pin: true,
      scrub: opts.scrub ?? 1,
      start: "top top",
      end: () => "+=" + distance(),
      invalidateOnRefresh: true,
    },
  });
}
