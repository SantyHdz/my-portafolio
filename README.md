# Santiago Hernandez, developer portfolio

A night map of the Aburrá Valley where each project is a hill. Scrolling moves the camera between them.

Live site: https://my-portafolio-santyhdz-full-stack.vercel.app

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- React Three Fiber and Three.js, with custom GLSL for the contour lines, river and city lights
- GSAP (ScrollTrigger, SplitText) for scroll-driven camera and text, Lenis for smooth scrolling
- Motion for interface transitions, Tailwind CSS 4

## Where things live

- `lib/content.ts`: all copy in English and Spanish, projects and links
- `lib/terrain.ts`: the height function and the position of each hill
- `lib/view.ts`: one camera station per section
- `components/terrain-scene.tsx`: the 3D scene and shaders
- `components/site.tsx`: page sections and scroll animation

The relief is an interpretation of the valley, not survey data. Visitors who prefer reduced motion get a still scene, and the page works without WebGL.

## Run locally

```bash
npm install
npm run dev
```
