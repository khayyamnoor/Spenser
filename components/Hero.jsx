"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  fadeUp,
  splitTextReveal,
  prefersReducedMotion,
} from "@/lib/animations";
import MagneticButton from "./MagneticButton";
import { CalendarIcon, PlayIcon, SparkIcon, ArrowIcon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

const HEAD_1 = "Boost Your eCommerce Sales With";
const HEAD_2 = "Expert Email & SMS Marketing.";

// wrap each word in a mask span for the per-line reveal
function Words({ text, accent }) {
  return text.split(" ").map((w, i) => (
    <span className={`w${accent ? " accent" : ""}`} key={(accent ? "b" : "a") + i}>
      <span>{w}</span>
    </span>
  ));
}

export default function Hero() {
  const headingRef = useRef(null);
  const pillRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const videoRef = useRef(null);
  const videoWrapRef = useRef(null);

  // Framer mouse spotlight (non-scroll micro-interaction)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const onMove = (e) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeUp(pillRef.current, { start: "top 95%", y: 16 });
      splitTextReveal(headingRef.current, { stagger: 0.06, start: "top 90%" });
      fadeUp(subRef.current, { start: "top 95%", delay: 0.15 });
      fadeUp(ctaRef.current, { start: "top 95%", delay: 0.3 });

      // scroll-scrubbed video expansion (transform only)
      if (prefersReducedMotion()) {
        gsap.set(videoRef.current, { scale: 1 });
      } else {
        gsap.fromTo(
          videoRef.current,
          { scale: 0.72 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: videoWrapRef.current,
              start: "top bottom",
              end: "top 30%",
              scrub: 1,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" onMouseMove={onMove}>
      <motion.div className="hero-spotlight" style={{ left: sx, top: sy }} />

      <div className="container">
        <div className="pill" ref={pillRef}>
          <span className="spark">
            <SparkIcon />
          </span>
          Click Here
          <span className="tag">Subscribe To My Newsletter</span>
        </div>

        <h1 ref={headingRef}>
          <Words text={HEAD_1} />
          <Words text={HEAD_2} accent />
        </h1>

        <p className="hero-sub" ref={subRef}>
          Unlock the full potential of your online store with personalized,
          data-driven marketing strategies designed to increase conversions,
          revenue, and customer loyalty.
        </p>

        <div className="hero-cta" ref={ctaRef}>
          <MagneticButton href="#book" className="btn btn-primary">
            <CalendarIcon />
            Book Your Klaviyo Audit
          </MagneticButton>
          <MagneticButton href="#integrations" className="btn">
            See how it works
            <ArrowIcon />
          </MagneticButton>
        </div>
      </div>

      {/* scroll-scrub video frame — replace placeholder with real video later */}
      <div className="video-wrap" ref={videoWrapRef}>
        <div className="video-frame" ref={videoRef}>
          <div className="video-placeholder">
            <div className="play-btn">
              <PlayIcon />
            </div>
            <span className="video-label">VIDEO — COMING SOON</span>
          </div>
        </div>
      </div>
    </section>
  );
}
