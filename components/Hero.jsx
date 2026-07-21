"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import DecodeText from "./DecodeText";
import MagneticButton from "./MagneticButton";
import { CalendarIcon, PlayIcon, SparkIcon, ArrowIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  // mouse spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const onMove = (e) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  // scroll-scrub video expansion
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.42], [0.72, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.42], [60, 22]);
  const glow = useTransform(
    scrollYProgress,
    [0, 0.42],
    ["0px 0px 0px rgba(52,211,153,0)", "0 50px 140px -40px rgba(52,211,153,0.35)"]
  );
  const yParallax = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section className="hero" id="top" onMouseMove={onMove}>
      <motion.div className="hero-spotlight" style={{ left: sx, top: sy }} />

      <div className="container">
        <motion.div
          className="pill"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
        >
          <span className="spark">
            <SparkIcon />
          </span>
          Click Here
          <span className="tag">Subscribe To My Newsletter</span>
        </motion.div>

        <h1>
          <DecodeText text="Boost Your eCommerce Sales With " />
          <motion.span
            className="accent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
          >
            Expert Email &amp; SMS Marketing.
          </motion.span>
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
        >
          Unlock the full potential of your online store with personalized,
          data-driven marketing strategies designed to increase conversions,
          revenue, and customer loyalty.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
        >
          <MagneticButton href="#book" className="btn btn-primary">
            <CalendarIcon />
            Book Your Klaviyo Audit
          </MagneticButton>
          <MagneticButton href="#integrations" className="btn">
            See how it works
            <ArrowIcon />
          </MagneticButton>
        </motion.div>
      </div>

      {/* scroll-scrub video frame — replace placeholder with the real video later */}
      <div className="video-wrap" ref={videoRef}>
        <motion.div
          className="video-frame"
          style={{ scale, borderRadius: radius, boxShadow: glow }}
        >
          <motion.div className="video-placeholder" style={{ y: yParallax }}>
            <div className="play-btn">
              <PlayIcon />
            </div>
            <span className="video-label">VIDEO — COMING SOON</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
