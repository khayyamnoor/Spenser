"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Vertical scroll-progress beam. GSAP-driven, scrubbed.
 * Compositor-only: fill uses scaleY, the dot uses translateY
 * (previously animated `top`, a layout-triggering property).
 */
export default function ScrollBeam() {
  const fillRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      if (fillRef.current) {
        gsap.set(fillRef.current, { transformOrigin: "top", scaleY: 1 });
      }
      if (dotRef.current) {
        gsap.set(dotRef.current, { xPercent: -50, yPercent: -50 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(fillRef.current, { transformOrigin: "top", scaleY: 0 });
      gsap.set(dotRef.current, { xPercent: -50, yPercent: -50 });

      gsap.to(fillRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
      gsap.to(dotRef.current, {
        y: () => window.innerHeight,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="beam" aria-hidden="true">
      <div className="beam-track" />
      <div ref={fillRef} className="beam-fill" style={{ height: "100vh" }} />
      <div ref={dotRef} className="beam-dot" />
    </div>
  );
}
