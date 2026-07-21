"use client";

import { useEffect, useRef } from "react";

/**
 * 3D "pop" hover text. Each character lifts toward the cursor
 * (translateZ + scale + slight tilt) with a neon glow, falling off
 * smoothly by distance. Transform-only (compositor), rAF-lerped for
 * smoothness, and self-parking (loop stops when idle).
 *
 * Accessibility: per-char spans are aria-hidden; a visually-hidden
 * copy carries the real text. Disabled for reduced-motion / touch.
 */
export default function PopText({ text, as: Tag = "span", className = "" }) {
  const wrapRef = useRef(null);
  const charsRef = useRef([]);
  const stateRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef(0);
  const runningRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noHover = window.matchMedia("(hover: none)").matches;
    if (reduced || noHover) return;

    const el = wrapRef.current;
    const chars = charsRef.current.filter(Boolean);
    stateRef.current = chars.map(() => ({
      z: 0, y: 0, s: 1, rx: 0, ry: 0,
      tz: 0, ty: 0, ts: 1, trx: 0, tryy: 0,
    }));

    const SIGMA = 55; // px falloff radius

    const step = () => {
      let moving = false;
      chars.forEach((c, i) => {
        const st = stateRef.current[i];
        if (mouseRef.current.active) {
          const cx = c.offsetLeft + c.offsetWidth / 2;
          const cy = c.offsetTop + c.offsetHeight / 2;
          const dx = mouseRef.current.x - cx;
          const dy = mouseRef.current.y - cy;
          const dist = Math.hypot(dx, dy);
          const inf = Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA));
          st.tz = inf * 46;
          st.ty = -inf * 12;
          st.ts = 1 + inf * 0.28;
          st.tryy = (dx / 42) * inf;
          st.trx = (-dy / 42) * inf;
        } else {
          st.tz = 0; st.ty = 0; st.ts = 1; st.trx = 0; st.tryy = 0;
        }
        st.z += (st.tz - st.z) * 0.18;
        st.y += (st.ty - st.y) * 0.18;
        st.s += (st.ts - st.s) * 0.18;
        st.rx += (st.trx - st.rx) * 0.18;
        st.ry += (st.tryy - st.ry) * 0.18;

        if (Math.abs(st.tz - st.z) > 0.05 || st.z > 0.1) moving = true;

        c.style.transform =
          `translate3d(0, ${st.y.toFixed(2)}px, ${st.z.toFixed(2)}px) ` +
          `rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) ` +
          `scale(${st.s.toFixed(3)})`;

        const glow = Math.max(0, Math.min(1, st.z / 46));
        c.style.textShadow =
          glow > 0.05
            ? `0 0 ${(glow * 18).toFixed(1)}px rgba(34,227,255,${(glow * 0.65).toFixed(2)})`
            : "";
      });

      if (moving || mouseRef.current.active) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        runningRef.current = false; // park until next interaction
      }
    };

    const ensureRunning = () => {
      if (!runningRef.current) {
        runningRef.current = true;
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const onEnter = () => {
      mouseRef.current.active = true;
      ensureRunning();
    };
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
      ensureRunning();
    };
    const onLeave = () => {
      mouseRef.current.active = false;
      ensureRunning(); // let it lerp back to rest, then park
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  const chars = text.split("");

  return (
    <Tag ref={wrapRef} className={`poptext ${className}`.trim()}>
      {chars.map((ch, i) => (
        <span
          key={i}
          className="pop-char"
          aria-hidden="true"
          ref={(node) => (charsRef.current[i] = node)}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
