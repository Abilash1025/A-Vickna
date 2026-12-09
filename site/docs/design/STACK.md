# A-Vickna · UI + animation stack (installed 2026)

Research sources: LogRocket Tailwind UI roundup, StackNotice 2026 Tailwind libs, daisyUI Angular docs, Flowbite Angular, SmashingApps animation guide, Anime.js docs, Open Props.

## CSS / UI (npm)

| Package | Role | Notes |
|--------|------|--------|
| `tailwindcss` + `@tailwindcss/postcss` | Utility CSS (v4) | Prefer as primary system when rebuilding |
| `daisyui` | Semantic Tailwind components | `@plugin "daisyui"` — Angular-friendly (CSS only) |
| `bootstrap` | Classic component CSS | Do **not** mix with Tailwind in the same stylesheet |
| `flowbite` | Tailwind UI kit + JS | Pair with Tailwind; Angular port exists as `flowbite-angular` (optional) |
| `open-props` | Modern design tokens | Shadows, sizes, easings, animations as CSS variables |
| Fontsource Syne / Geist / Geist Mono | Brand type | Already in use |

Design token files downloaded:

- `docs/design/open-props.tokens.json`
- `docs/design/open-props.figma-tokens.json`

## Animation (npm)

| Package | Role |
|--------|------|
| `gsap` + ScrollTrigger | Pro timelines / scrub (already used) |
| `lenis` | Smooth scroll (already used) |
| `motion` | Modern motion primitives |
| `animate.css` | CSS utility animations (already wired) |
| `animejs` | Lightweight tween / scroll observer |
| `aos` | Zero-config scroll reveals (`data-aos`) |
| `lottie-web` | After Effects / LottieFiles JSON |
| `@formkit/auto-animate` | List add/remove/move transitions |
| `swiper` | Carousels / filmstrips |
| `three` | WebGL when needed |

## Mockups

Static experiments live in `public/lib-mockups/` — one library family per file so systems are not mixed.

## Rule for live Angular app

Pick **one** CSS system for production (recommended: Tailwind v4 + daisyUI + Ink Block B tokens). Keep GSAP + Lenis as the motion core; use AOS/Anime/Lottie only where they earn their bytes.
