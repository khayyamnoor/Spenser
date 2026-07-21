"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$/\\<>*01";

/**
 * Renders `text` and, when scrolled into view, "decodes" it:
 * each character flickers through random glyphs before locking in,
 * resolving left-to-right.
 */
export default function DecodeText({ text, className = "", speed = 34 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const [display, setDisplay] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    const chars = text.split("");
    let frame = 0;
    const revealEvery = 2; // frames between each locked char
    const id = setInterval(() => {
      frame += 1;
      const locked = Math.floor(frame / revealEvery);
      const out = chars
        .map((c, i) => {
          if (c === " ") return " ";
          if (i < locked) return c;
          return GLYPHS[Math.floor((Math.sin(frame * 9.7 + i * 3.1) * 0.5 + 0.5) * GLYPHS.length) % GLYPHS.length];
        })
        .join("");
      setDisplay(out);
      if (locked >= chars.length) clearInterval(id);
    }, speed);

    return () => clearInterval(id);
  }, [inView, text, speed]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
