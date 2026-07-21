"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import { CalendarIcon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // shrink + background once past the very top — driven by the shared
    // ScrollTrigger rAF, not a separate scroll listener
    const st = ScrollTrigger.create({
      start: 60,
      end: "max",
      onToggle: (self) => setScrolled(self.isActive),
      onRefresh: (self) => setScrolled(self.isActive),
    });
    return () => st.kill();
  }, []);

  return (
    <motion.nav
      className={`nav ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container nav-inner">
        <div className="nav-left">
          <a href="#top" className="logo" aria-label="Lessismoore home">
            L<span className="star">★</span>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="nav-link"
          >
            Instagram
          </a>
        </div>
        <MagneticButton href="#book" className="btn btn-primary" strength={0.25}>
          <CalendarIcon />
          Book Your Klaviyo Audit
        </MagneticButton>
      </div>
    </motion.nav>
  );
}
