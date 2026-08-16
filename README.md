# Immersive Web Graphix Studios LLC

Premium immersive web experiences. Spatial interfaces. WebGL storytelling.

**We Build Worlds You Can Feel.**

## Stack

- Next.js 15 (App Router)
- React Three Fiber + Drei
- `@14islands/r3f-scroll-rig` (DOM ↔ WebGL hybrid)
- MeshTransmissionMaterial (real glass)
- Post-processing (Bloom, Vignette, Noise)
- Tailwind CSS
- Lenis smooth scroll

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.tsx          # GlobalCanvas + SmoothScrollbar + post-processing
  page.tsx            # Hero + Glass Cards + Stats + CTA
  globals.css
components/
  GlassCard.tsx       # Hybrid DOM + 3D glass card with hover
  CinematicCamera.tsx # Subtle floating camera
```

## Brand

Immersive Web Graphix Studios LLC  
Spatial design for the next web.
