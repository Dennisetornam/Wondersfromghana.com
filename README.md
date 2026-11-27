# Wonders from Ghana's Volta River — Landing Page

A premium single-page landing site for the children's book trilogy by Princess Asie Ocansey & Olufunmilola Serwa Babalola, born in Ada, Ghana.

> *"One Wish. One Prayer. One Miracle."*

---

## ✨ What's inside

A scroll-driven brand site with:

- Layered parallax hero (sunrays, distant fish, bubbles, seaweed)
- World map → Ghana zoom intro
- Three book scenes with pinned story cinema
- Animated character cast (tab/hover-driven)
- Trilogy bundle CTA
- **Interactive Soul-Name tool** (Ghanaian *kradin* calculator)
- Naming Ceremony Tour 2026 section
- Reviews carousel / grid
- Mother-daughter author section
- Accordion FAQ
- Final CTA + newsletter
- Sticky mobile bottom-bar CTA

---

## 🛠 Tech stack

- **Vite 5** + **React 18** — fast SPA
- **Tailwind CSS 3** — brand-token design system
- **Framer Motion 11** — declarative animations
- **GSAP + ScrollTrigger** — scroll-driven parallax & pinning
- **Lenis** — smooth scroll, GSAP-synced
- **React Icons** — minimal icon set

Wired for accessibility: `prefers-reduced-motion`, focus-visible rings, semantic HTML, ARIA labels.

---

## 📁 File structure

```
Landing Page/
├── index.html                    SEO meta, OG, JSON-LD, fonts
├── tailwind.config.js            Brand tokens, fluid type, keyframes
├── postcss.config.js
├── vite.config.js
├── package.json
├── public/
│   ├── favicons + robots.txt
│   └── images/
│       ├── books/                3 book covers
│       ├── characters/           fish · frogs · whale
│       ├── scenes/               scene illustrations per book
│       ├── world/                Ghana + world maps
│       └── textures/             seaweed · bubbles · coral · sunrays
└── src/
    ├── main.jsx                  React entry
    ├── App.jsx                   Section composition
    ├── index.css                 Tailwind + brand utilities
    ├── lib/
    │   └── utils.js              cn(), lerp, seededRandom
    ├── hooks/
    │   ├── useReducedMotion.js
    │   └── useMediaQuery.js
    ├── data/
    │   ├── books.js              Book copy, scenes, themes
    │   ├── characters.js
    │   ├── kradin.js             Ghanaian day-name logic
    │   ├── reviews.js
    │   ├── faq.js
    │   └── tour.js
    └── components/
        ├── providers/
        │   └── LenisProvider.jsx Lenis + GSAP ticker sync
        ├── animations/
        │   ├── BubbleField.jsx
        │   ├── SunRays.jsx
        │   ├── Sparkles.jsx
        │   ├── FloatingFish.jsx
        │   └── Seaweed.jsx
        ├── ui/
        │   ├── Button.jsx
        │   ├── Navbar.jsx
        │   ├── ScrollCue.jsx
        │   ├── BookMockup.jsx    3D-feel CSS-transform book
        │   ├── Eyebrow.jsx
        │   └── StickyMobileCTA.jsx
        └── sections/
            ├── Hero.jsx
            ├── WorldIntro.jsx
            ├── SeriesPromise.jsx
            ├── BookScene.jsx     reusable, one per book
            ├── Characters.jsx
            ├── TrilogyBundle.jsx
            ├── SoulName.jsx      Interactive kradin tool
            ├── Tour.jsx
            ├── Reviews.jsx
            ├── Authors.jsx
            ├── FAQ.jsx
            ├── FinalCTA.jsx
            └── Footer.jsx
```

---

## 🎨 Design system

### Color tokens (Tailwind)

| Token | Hex | Use |
|---|---|---|
| `volta-red` | `#E63946` | Primary CTA, accent |
| `volta-gold` | `#F4B400` | Primary CTA, sparkles |
| `volta-green` | `#0F7A2E` | Tertiary accent |
| `deep` / `river` / `shallow` | underwater gradient |
| `wish-coral` / `prayer-aubergine` / `miracle-gold` | book accents |
| `paper` | `#FBF7F0` | Body background |
| `ink-90` / `ink-70` / `ink-50` | typography |

### Typography

- **Fraunces** — display serif (headings, narration)
- **Bagel Fat One** — playful display (book titles, soul names)
- **Inter** — body and UI

Fluid type via `clamp()` — see `tailwind.config.js`.

---

## 🚀 Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve dist/ locally
```

---

## 🌐 Deployment

### Vercel (recommended)

1. Push this folder to a GitHub repo.
2. Import into [vercel.com](https://vercel.com/new) — auto-detects Vite.
3. Build command: `npm run build` · Output directory: `dist`.
4. Add your custom domain in the Vercel dashboard.

### Netlify

1. New site from Git → select repo.
2. Build command: `npm run build` · Publish directory: `dist`.

### Cloudflare Pages

1. Create application → Pages → Connect to Git.
2. Build command: `npm run build` · Output: `dist`.

### Static host (any CDN)

```bash
npm run build
# Upload contents of dist/ to S3, GitHub Pages, etc.
```

---

## 🔌 Integration hooks (later)

These are scaffolded as TODO interfaces — drop your provider in:

1. **Newsletter form** — `src/components/sections/FinalCTA.jsx` → swap the `handleSubmit` body for your provider (Mailchimp / Resend / Sanity webhook).
2. **Checkout button** — every "Get the Trilogy" CTA points to `#final-cta` / `#trilogy-bundle`. Replace `href` with your payment URL (Stripe Checkout, Paystack, Flutterwave, Hubtel, etc.) when ready.
3. **Reviews / FAQ / Tour dates** — currently in `src/data/*.js`. To wire Sanity, swap exports for `useSanity('reviews')` etc.

---

## ♿ Accessibility

- All animations respect `prefers-reduced-motion`
- Keyboard navigable (Tab through nav, form, accordion)
- ARIA labels on icon buttons, sections, regions
- Focus-visible rings on all interactives
- Semantic HTML (`<section>`, `<nav>`, `<article>`, `<figure>`)
- Color contrast passes WCAG AA on text

---

## ⚡ Performance budget

Production build at v1:

| Asset | Raw | Gzip |
|---|---|---|
| HTML | 3.9 kB | 1.45 kB |
| CSS | 43 kB | 7.97 kB |
| JS | 496 kB | 163 kB |

To reduce further: dynamic-import GSAP per section or replace with native CSS where motion is decorative.

---

## 🪶 Credits

Story & illustrations © 2026 Princess Asie Kabuki Ocansey & Olufunmilola Serwa Babalola.
Published by Nekotech Center of Excellence. ISBN 978-9988-3-9851-4.

Site engineered with care for the diaspora.
*Osey yie! ⭐*
