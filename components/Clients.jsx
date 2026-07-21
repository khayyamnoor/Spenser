"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";

const CLIENTS = [
  "OUTBACK TOURER",
  "NUAMŌRE",
  "mycavoodle",
  "ISLAND VIBES",
  "HOLLIS",
  "AURELIA",
  "NORTHWIND",
];

const wrap = (min, max, v) => {
  const range = max - min;
  const mod = (((v - min) % range) + range) % range;
  return mod + min;
};

export default function Clients() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  // logos skew and streak based on scroll speed
  const skew = useTransform(smoothVelocity, [-2000, 0, 2000], [8, 0, -8], {
    clamp: true,
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);
  const baseSpeed = 3; // % per second baseline drift

  useAnimationFrame((t, delta) => {
    let moveBy = direction.current * baseSpeed * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    moveBy += direction.current * moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  // four copies so the -50% wrap loops seamlessly
  const loop = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <section className="clients">
      <span className="eyebrow">Trusted by growing eCommerce brands</span>
      <div className="marquee">
        <motion.div className="marquee-track" style={{ x, skewX: skew }}>
          {loop.map((name, i) => (
            <span className="client-logo" key={i}>
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
