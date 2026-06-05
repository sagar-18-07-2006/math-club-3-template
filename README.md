# Möbius Polytron Mathematics Club Website

A React + Vite website for the Mathematics Club of IIIT Raichur built around a Möbius strip navigation concept.

## Concept

When a user clicks a navigation link, the current webpage visually integrates into a polygonal orb, travels across a real 3D Möbius strip on desktop, then differentiates into the selected page content. Mobile devices use a lighter CSS fallback for smoother performance.

## Features

- React + Vite
- React Router routes
- Real Three.js Möbius strip on desktop
- Polygon / Polytron orb transition
- Integration and differentiation themed animation
- Mobile lightweight fallback
- Dark/light mode with localStorage
- Separated club data
- Vercel SPA routing fix

## Routes

- `/`
- `/events`
- `/problems`
- `/leaderboard`
- `/magazine`
- `/achievements`
- `/team`
- `/team/:teamSlug`
- `/developers`
- `/blog`

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy on Vercel

`vercel.json` is included so direct route refreshes work correctly.

## First-visit eligibility gate

This version includes a first-visit entry experience:

1. The visitor sees a simple question: `1 + 1 = ?`.
2. If the answer is `2`, the site shows the title `You are eligible`.
3. The full Möbius Polytron animation runs once.
4. The answer state is saved in `localStorage` using `mobiusGatePassed`.
5. Future visits skip the gate and normal page navigation uses a lighter transition.

To test the first-visit animation again, clear browser localStorage or run this in DevTools:

```js
localStorage.removeItem('mobiusGatePassed')
```
