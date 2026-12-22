# Personalised Birthday Surprise Website

> **Phase 1 — Foundation Only**
> Project setup, responsive layout rules, and soft-romantic design system tokens. Scenes, illustrations, audio, and animations will be added in subsequent phases.

## Tech Stack

- **Framework:** React + Vite (JavaScript)
- **Styling:** CSS3 Custom Properties & Modular Stylesheets
- **Motion:** Framer Motion (timing/easing tokens ready; respects `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Media:** SVG & HTML5 Audio (to be integrated in later phases)

## Folder Structure

```text
website/
├── public/
│   └── assets/
│       ├── audio/
│       ├── backgrounds/
│       ├── cake/
│       ├── characters/
│       ├── decorations/
│       ├── fonts/
│       ├── memories/
│       └── videos/
├── src/
│   ├── animations/    # Motion timing, easing & reduced-motion helpers
│   ├── assets/        # Imported static assets
│   ├── components/    # Generic reusable UI primitives
│   ├── data/          # Content & configuration data (later phases)
│   ├── hooks/         # Reusable React hooks
│   ├── scenes/        # Scene views (later phases)
│   ├── styles/        # Design tokens, typography, layout, buttons, reset
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

## Design System

### Colour Palette
- **Blush:** `#FCEEF2`
- **Soft Rose:** `#F5D5DF`
- **Accent Pink:** `#D98AA6`
- **Cream:** `#FFF9F5`
- **Deep Mauve:** `#6D4B56`
- **White:** `#FFFFFF`

### Typography
- **Headings:** `Cormorant Garamond` (with Georgia / serif fallback)
- **Body:** `Poppins` (with system sans-serif fallback)
- **Handwritten:** `Caveat` (with cursive fallback)

### Responsive Breakpoints (Mobile-First)
- **Mobile Portrait:** `< 480px`
- **Mobile Landscape / Small Tablet:** `>= 480px` (`30rem`)
- **Tablet:** `>= 768px` (`48rem`)
- **Desktop:** `>= 1024px` (`64rem`)
- **Large Desktop:** `>= 1280px` (`80rem`)

## Getting Started

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```
