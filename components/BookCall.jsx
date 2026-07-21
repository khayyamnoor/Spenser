"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import DecodeText from "./DecodeText";
import { CalendarIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1];

export default function BookCall() {
  return (
    <section className="section book" id="book">
      <div className="container">
        <motion.div
          className="book-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.7, ease }}
        >
          {/* rotating orbit rings */}
          <motion.div
            className="orbit"
            style={{ width: 520, height: 520 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="orbit"
            style={{ width: 760, height: 760 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />

          <span className="eyebrow">Let’s talk</span>
          <h2>
            Book a Call With <DecodeText text="Spencer" />
          </h2>
          <p>
            Get a personalised breakdown of how the Email Marketing Matrix can
            increase your revenue — no fluff, just strategy.
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <MagneticButton href="#top" className="btn btn-primary">
              <CalendarIcon />
              Book Your Klaviyo Audit
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
