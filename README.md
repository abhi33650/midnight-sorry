# Midnight Sorry

A cinematic, emotionally subtle, midnight-galaxy interactive apology website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **Lottie**, **Lucide React**, **Canvas Confetti**, and **HTML5 Canvas**.

> Designed strictly with abstract galaxy aesthetics — stars, nebulas, glowing orbs, aurora lighting, and geometric particles. Zero hearts anywhere.

---

## Highlights & Features

- **Midnight Galaxy Aesthetic**: Deep `#080B18` / `#10152B` canvas layered with drifting violet (`#8B5CF6`), indigo (`#6366F1`), sky blue (`#38BDF8`), and lavender (`#C4B5FD`) nebula gradients, diagonal aurora bands, and high-resolution deep-space imagery with automatic CSS fallbacks.
- **Four-Screen Interactive Storytelling Flow**:
  1. **Welcome** — Centerpiece 3D-style glowing abstract orb with two tilted orbiting rings, GSAP entrance timeline, twinkling stars, and shooting stars.
  2. **The Apology** — Frosted glassmorphism card with a custom Lottie celestial pulse accent and staggered scroll-triggered paragraph reveals.
  3. **The Forgiveness Question** — Respectful, zero-pressure choice between *"Yes, I Forgive You"* (full-screen purple/blue/lavender/silver geometric confetti celebration + luminous bloom transition) and *"I Need Some Time"* (calm fade-in acknowledgment with no celebration effects).
  4. **Final Message** — Tailored closing reflection (*"Thank You."* or *"That's Okay."*) with an *"Experience Again"* restart control.
- **Custom HTML5 Canvas Starfield**: Multi-depth twinkling stars, four-point glints, and geometric diamonds with smooth desktop mouse parallax and mobile-optimized particle density.
- **Generative Ambient Audio (Optional)**: Self-contained Web Audio API ambient midnight chord pad and delicate button chimes. Off by default — never autoplays without user interaction.
- **Accessibility & Performance**: Respects `prefers-reduced-motion`, includes skip link, ARIA live regions, semantic landmarks, keyboard focus rings, responsive touch-friendly targets, lazy-loaded external imagery, and proper animation/event listener cleanup.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18, TypeScript, Vite 6 |
| Styling | Tailwind CSS 3, custom CSS keyframes |
| Motion | Framer Motion, GSAP |
| Vector Animation | Lottie (`lottie-react`) with local Bodymovin JSON assets |
| Particles & Effects | HTML5 Canvas, `canvas-confetti` (geometric star/diamond shapes) |
| Icons | Lucide React |
| Audio | Web Audio API (procedural royalty-free ambient pad & chimes) |

---

## Project Structure

```text
midnight-sorry/
├── public/
│   └── assets/
│       └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── celestialPulse.json
│   │   ├── cosmicLoader.json
│   │   └── nebulaAssets.ts
│   ├── components/
│   │   ├── AnimatedOrb.tsx
│   │   ├── GalaxyBackground.tsx
│   │   ├── GlassCard.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── LottieAccent.tsx
│   │   ├── PrimaryButton.tsx
│   │   ├── ScreenProgress.tsx
│   │   ├── ShootingStars.tsx
│   │   ├── SoundToggle.tsx
│   │   └── StarField.tsx
│   ├── hooks/
│   │   ├── useMouseParallax.ts
│   │   ├── useReducedMotion.ts
│   │   └── useSound.ts
│   ├── sections/
│   │   ├── Apology.tsx
│   │   ├── FinalMessage.tsx
│   │   ├── Forgiveness.tsx
│   │   └── Welcome.tsx
│   ├── styles/
│   │   └── animations.css
│   ├── utils/
│   │   └── galaxyCelebration.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── types.ts
│   └── vite-env.d.ts
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deploy on Render

This repository includes a ready-to-use Render Blueprint ([`render.yaml`](./render.yaml)) configured as a **Static Site** with Vite build settings, SPA rewrite rules, caching, and security headers.

**One-click Blueprint deploy:**

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/abhi33650/midnight-sorry)

Or manually in the [Render Dashboard](https://dashboard.render.com/):

1. Click **New → Static Site** (or **New → Blueprint**).
2. Connect the `abhi33650/midnight-sorry` GitHub repository (`main` branch).
3. Use these settings (auto-filled when using Blueprint):
   - **Build Command**: `npm ci && npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variable**: `NODE_VERSION=22`
   - **Rewrite Rule**: `/*` → `/index.html`

---

## Asset Credits & Licenses

- **Deep-space nebula photography**: Loaded from [Unsplash](https://unsplash.com) (NASA / Jeremy Thomas, Solen Feyissa, Aron Visuals) under the [Unsplash License](https://unsplash.com/license), with automatic CSS gradient fallbacks when offline.
- **Lottie vector animations**: Original custom Bodymovin JSON compositions (`cosmicLoader.json`, `celestialPulse.json`) bundled locally in `src/assets/`.
- **Ambient soundtrack & chimes**: Procedurally synthesized in real time via the Web Audio API — no copyrighted audio files required.
- **Typography**: `Cormorant Garamond`, `Plus Jakarta Sans`, and `Space Grotesk` via Google Fonts.
