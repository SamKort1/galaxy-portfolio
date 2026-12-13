# Sam Kort — portfolio

My portfolio. The home page scrolls as one camera move around a black hole drawn in a shader. There is a second page about my AI setup, and the CV is a page too.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4
- three.js through `@react-three/fiber`, `drei` and `postprocessing`
- Lenis for smooth scroll, Motion for reveals
- EmailJS (server action) for the contact form

## Run it

```bash
npm install
npm run dev
```

The contact form needs four EmailJS variables. Copy `.env.example` to `.env.local` and fill them in.

```bash
npm run lint
npm run build
```

## Pages

| Route | What |
| --- | --- |
| `/` | About, work, how I work, experience, contact. |
| `/ai` | The long version of how I work with AI: skills, sessions, rules. No 3D scene. |
| `/cv` | The CV as an A4 page. `public/cv.pdf` is printed from it. |

## Updating the CV

The CV reads from `content/cv.ts` and `content/profile.ts`. After changing either, start the dev server and print the page to `public/cv.pdf`:

```bash
CV_URL=http://localhost:3000/cv npm run cv
```

It uses headless Chrome. Set `CHROME_PATH` if Chrome is not in the default place. The CV has to stay on one page, so check the PDF after a change.

## Where things live

| Path | What |
| --- | --- |
| `content/` | All text and data: `profile.ts`, `work.ts`, `how.ts`, `ai.ts`, `cv.ts`. Edit text here, not in components. |
| `components/sections/` | One file per section of the home page, plus `AiDetail.tsx` for `/ai`. |
| `components/scene/` | The 3D scene. |
| `components/scene/blackHoleShader.ts` | The sky: light bent around a black hole, the disk, stars and nebula, in one fragment shader. |
| `components/scene/shots.ts` | One camera shot per section, with a separate set for portrait screens. Tune framing here. |
| `components/scene/quality.ts` | Quality tiers (march steps, pixel ratio, particle count). |
| `lib/scroll.ts` | The scroll state the scene reads every frame. |
| `scripts/build-cv.mjs` | Prints `/cv` to `public/cv.pdf`. |
| `public/media/` | Screenshots and clips. |

## How the scene works

`SmoothScroll` measures every `[data-chapter]` section and writes a position into a plain module-level store. `Rig` reads it each frame and blends between the neighbouring shots, so no React state changes while scrolling. The pinned "one ticket" walkthrough drives the orbiting ticket the same way through `[data-pipeline-track]`.

Shaders compile before the first frame (`Warmup` in `SceneCanvas.tsx`), and the canvas steps its pixel ratio down if the frame rate drops. With `prefers-reduced-motion`, smooth scroll and the entrance animations are turned off.

## Media and quotes

Everything in `public/media/` is a real screenshot or recording of the project it sits next to. Nothing on the site is a generated image.

The quote cards in "How I work" are things I actually wrote, copied as written. Don't add one that isn't.
