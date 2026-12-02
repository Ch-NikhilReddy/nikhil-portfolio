# Nikhil Reddy Chittepu - Interactive Developer Portfolio

A personal portfolio for Nikhil Reddy Chittepu, Software Developer and Full-Stack Developer (B.Tech Information Technology, graduating 2027, Hyderabad, India).

The home page opens with a cinematic car scene. The car drives in, stops, and breaks apart into labelled components. Each component maps to a technical skill area, so the skills are explored through the car rather than a plain list.

## Features

- **Cinematic intro** - a dark road scene with a 1990s-style sedan that drives in, drifts, and stops, with a skip button.
- **Exploded-view car** - twelve components (engine, transmission, dashboard, wheels, chassis, and more) float apart. Hover or click one to see its skill card.
- **Skill mapping** - skills are grouped by car component (for example Engine for programming, Transmission for backend development).
- **Project garage** - verified projects: 2Carvn, HostelMitra, and Millet Jar, each with its stack, features, and GitHub link.
- **GitHub activity** - repositories, languages, and recently updated projects, loaded from the public GitHub API with caching and a fallback when rate-limited.
- **Contact form** - validated in the browser with Zod. Submitting opens a pre-filled email to the owner; no message is stored on a server.
- **Accessibility** - keyboard-accessible controls, reduced-motion support, and a static fallback when WebGL is unavailable.

## Tech stack

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS
- Three.js with React Three Fiber and Drei
- GSAP and Framer Motion
- Zod for form validation

## Getting started

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Environment variables

None are required. The GitHub section reads public data without a token. If you later add a token to raise GitHub API rate limits, keep it server-side only and never expose it with a `NEXT_PUBLIC_` prefix.

## Project structure

```
app/                 Routes, layout, global styles
components/
  car/               3D scene, car model, intro overlay, controls, part cards
  sections/          Header, about, experience, projects, GitHub, contact, footer
lib/
  site.ts            Personal details, projects, and copy
  car-parts.ts       Car component to skill mapping
  intro-timeline.ts  Intro animation timing and car path
  github.ts          GitHub API client with caching
  contact-schema.ts  Contact form validation
  webgl.ts           WebGL capability check
  use-engine-sound.ts, use-reduced-motion.ts  Client hooks
```

## Deployment

The project is a standard Next.js app and deploys to Vercel with no extra configuration:

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Keep the default build command (`next build`) and output settings.

## Current limitations

- The car is a procedurally built prototype, not a licensed 3D model. It is built from simple geometry so every part can separate, and it is a stand-in until a licensed GLB/GLTF model is added.
- The engine sound is off by default and only plays after the visitor turns it on.
- The contact form does not store messages on a server. It opens the visitor's email client with the message filled in.

## Contact

- Email: available on the site's contact section
- GitHub: [github.com/reddynikhil8572-boop](https://github.com/reddynikhil8572-boop)
