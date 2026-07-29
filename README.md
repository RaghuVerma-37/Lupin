# Lupin

Marketing site for **Lupin** — _Human Intelligence for Frontier AI_.

A single-page React application: every nav item is an in-page anchor, so there is
no router and no data fetching. Built with React 19, Vite, TypeScript, Tailwind
CSS v4, Framer Motion, and Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run lint     # oxlint
npm run preview  # serve the production build
```

## Design direction — "Calibration Lab"

The page is styled as precision instrumentation, because measurement is what
Lupin actually sells. That decision drives every visual choice:

- **Hairlines and tick marks** instead of shadows and rounded cards. Section
  dividers are 1px grid gaps; the metric strip reads as a row of readouts.
- **Mono type as UI furniture** — eyebrows, channel labels (`CH.01`), indices,
  and metrics are all set in Geist Mono, so the sans face is reserved for
  content.
- **Signal teal** (`#4FD1C5`) means *live* and is never used decoratively.
  Amber appears once, for form errors.
- **The signature element** is the hero canvas: a network that periodically
  carries a pulse outward from a random node. It is the company's thesis — a
  human check propagating through a model — not ambient decoration.

Tokens live in [src/index.css](src/index.css) under `@theme`. Change a value
there and it propagates everywhere; components reference token names
(`bg-surface`, `text-ink`, `border-line`) and never raw hex.

> One naming note: the darkest surface token is `--color-canvas`, not `base`.
> Tailwind already ships a `text-base` font-size utility, and `--color-base`
> would collide with it.

## Structure

```
src/
├── components/
│   ├── layout/       Navbar, Footer
│   ├── sections/     One file per band of the page, in render order
│   ├── ui/           Button, Card, Section, SectionHeader, Eyebrow,
│   │                 Counter, Reveal, TickRail, Logo
│   └── visuals/      SignalGrid (hero canvas)
├── data/site.ts      All copy and content lists
├── hooks/            usePrefersReducedMotion, useScrollSpy, useScrolled
├── lib/utils.ts      cn(), pad()
├── types.ts          Content model shared by data and components
├── App.tsx           Section order
└── index.css         Design tokens, base layer, motif utilities
```

## Extending it

**Change any copy** — edit [src/data/site.ts](src/data/site.ts). Services,
features, lifecycle stages, industries, career tracks, resources, metrics, and
the nav are all typed arrays. Sections render whatever is in them, so adding a
seventh service needs no component changes.

**Add a section** — create it in `components/sections/`, compose `Section` +
`SectionHeader` + `Reveal`, and drop it into `App.tsx`. If it should appear in
the nav, add an entry to `NAV_LINKS`; `SECTION_IDS` and the scroll-spy derive
from it automatically. Give the `<section>` an `id` matching the anchor.

**Spacing** — sections never set their own padding; `Section` owns the vertical
rhythm and horizontal gutter. Pass `className` for colour or borders only. This
is deliberate: it keeps two section-level padding rules from cancelling each
other out.

**Buttons** — `Button` renders an `<a>` when given `href`, a `<button>`
otherwise. Do not pass display utilities (`hidden`, `block`) to it; they tie
with the `inline-flex` in its own base classes and lose unpredictably. Put
visibility on a wrapper element instead.

## Contact form

[src/components/sections/Contact.tsx](src/components/sections/Contact.tsx) has
full client-side validation and idle / submitting / success states, but **no
backend**. `handleSubmit` validates, waits 900ms so the pending state is
visible, then logs the payload. Replace that block with your own request:

```ts
await fetch('/api/contact', { method: 'POST', body: JSON.stringify(values) })
```

## Accessibility and motion

Every animation is gated on `prefers-reduced-motion`. `Reveal` renders a plain
element, `Counter` jumps to its final value, and `SignalGrid` paints one static
frame. Verified: with reduced motion on, no element is left at opacity 0.

Also covered: skip-to-content link, visible focus rings, labelled form fields
with `aria-invalid` / `aria-describedby`, `role="alert"` errors, an
`aria-expanded` mobile menu that traps body scroll and closes on Escape.

## Verified

Checked in headless Chrome against the running dev server:

- No console errors on load or interaction
- Zero horizontal overflow at 360 / 390 / 414 / 640 / 768 / 1024 / 1280 / 1440 / 1920px
- Navbar CTA, hamburger, and desktop nav swap at the correct breakpoints
- Counters settle on 99.5% · 40+ · 100+ · 24/7
- Form: empty submit surfaces three errors, invalid email is caught, valid
  submit reaches the success panel
- Mobile menu opens, locks scroll, closes on Escape, restores scroll
