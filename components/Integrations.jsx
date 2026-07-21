"use client";

import { motion, useTime, useTransform } from "framer-motion";
import PopText from "./PopText";

const HUB = { x: 500, y: 260 };
const LEFT = [
  { x: 180, y: 130, glyph: "∞", label: "Meta" },
  { x: 180, y: 260, glyph: "◎", label: "Instagram" },
  { x: 180, y: 390, glyph: "✳", label: "ChatGPT" },
];
const RIGHT = [
  { x: 820, y: 130, glyph: "$", label: "Shopify" },
  { x: 820, y: 260, glyph: "✦", label: "Klaviyo" },
  { x: 820, y: 390, glyph: "★", label: "Reviews" },
];

const EDGES = [
  ...LEFT.map((n, i) => ({ from: n, to: HUB, delay: i * 0.22 })),
  ...RIGHT.map((n, i) => ({ from: HUB, to: n, delay: 0.4 + i * 0.22 })),
];

function Packet({ from, to, delay }) {
  const time = useTime();
  const p = useTransform(time, (t) => ((t / 2600 + delay) % 1));
  const cx = useTransform(p, (v) => from.x + (to.x - from.x) * v);
  const cy = useTransform(p, (v) => from.y + (to.y - from.y) * v);
  const opacity = useTransform(p, [0, 0.08, 0.92, 1], [0, 1, 1, 0]);
  return <motion.circle r="4.5" className="packet" cx={cx} cy={cy} style={{ opacity }} />;
}

function Node({ node, hub = false }) {
  return (
    <g>
      <circle
        cx={node.x}
        cy={node.y}
        r="34"
        className={hub ? "node-hub" : "node-circle"}
      />
      <text x={node.x} y={node.y} className="node-glyph" fill={hub ? "#5eead4" : "#f2f5f4"}>
        {node.glyph}
      </text>
      {node.label && (
        <text x={node.x} y={node.y + 58} className="node-label">
          {node.label}
        </text>
      )}
    </g>
  );
}

export default function Integrations() {
  return (
    <section className="section" id="integrations">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Integrations</span>
          <PopText as="h2" text="Connect with your favorite platforms" />
          <p>Seamlessly integrate with social media, AI services, and business tools.</p>
        </div>

        <motion.div
          className="graph-shell"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 1000 520" role="img" aria-label="Integration network">
            {/* edges draw themselves on enter */}
            {EDGES.map((e, i) => (
              <motion.line
                key={`e-${i}`}
                x1={e.from.x}
                y1={e.from.y}
                x2={e.to.x}
                y2={e.to.y}
                className="edge"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: "easeInOut" }}
              />
            ))}

            {/* flowing data packets */}
            {EDGES.map((e, i) => (
              <Packet key={`p-${i}`} from={e.from} to={e.to} delay={e.delay} />
            ))}

            {/* hub glow ring */}
            <motion.circle
              cx={HUB.x}
              cy={HUB.y}
              r="34"
              fill="none"
              stroke="#34d399"
              strokeWidth="1"
              animate={{ scale: [1, 1.55, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />

            {LEFT.map((n) => (
              <Node key={n.label} node={n} />
            ))}
            {RIGHT.map((n) => (
              <Node key={n.label} node={n} />
            ))}
            <Node node={{ ...HUB, glyph: "✉" }} hub />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
