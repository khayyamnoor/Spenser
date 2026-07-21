"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollBeam() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const scaleY = progress;
  const dotTop = useTransform(progress, [0, 1], ["0vh", "100vh"]);

  return (
    <div className="beam" aria-hidden="true">
      <div className="beam-track" />
      <motion.div className="beam-fill" style={{ height: "100vh", scaleY }} />
      <motion.div className="beam-dot" style={{ top: dotTop }} />
    </div>
  );
}
