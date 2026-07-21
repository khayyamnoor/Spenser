# Lessismoore — "The Signal" Landing Page

A dark, emerald-accented landing page for Spencer Moore's email & SMS marketing
studio, built around a single idea: **the whole page visualizes data/email
flowing through a system.**

Built with **Next.js 14 (App Router)**, **Framer Motion**, **Lenis** smooth
scroll, and hand-written CSS (no Tailwind).

## Signature scroll effects

| Effect | Where | How |
| --- | --- | --- |
| Buttery smooth scroll | Whole page | Lenis inertia wheel + anchor scrolling |
| Signal beam | Left edge | Scroll-progress fill + glowing traveling dot |
| Decode / scramble text | Hero H1, "Spencer" | Letters flicker through glyphs then lock in on scroll-into-view |
| Scroll-scrubbed video | Hero middle | Frame expands from a pill to full-width as you scroll — **replace the placeholder with the real video later** |
| Velocity-reactive marquee | Client logos | Logos skew & change speed based on scroll velocity |
| Self-drawing network | Integrations | SVG edges draw themselves; animated packets flow source → hub → destination |
| Magnetic buttons | CTAs | Buttons lean toward the cursor with a glow that tracks the pointer |
| Rotating orbit rings | Book-a-Call | Concentric rings counter-rotate behind the CTA |

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Pushed to GitHub and deployed on Vercel — Vercel installs deps and builds in the
cloud (no local `node_modules` needed).

## To finish later

- Drop the real hero video into `components/Hero.jsx` (replace `.video-placeholder`)
- Point CTAs (`#book`) at the real Calendly / booking link
- Swap client wordmarks for real logo SVGs in `components/Clients.jsx`
- Set the real Instagram URL in `components/Nav.jsx`
