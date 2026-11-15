# KVMSLabs website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · React Three Fiber.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build (every page prerenders static)
npm run lint
```

## Where things live

```
app/
  page.tsx                  home
  about | solutions | vision | contact
  products/page.tsx         product index
  products/[slug]/page.tsx  one page per product, generated from lib/products.ts
  legal/privacy | legal/terms
  sitemap.ts, robots.ts
components/
  site/        nav, footer, logo
  sections/    the composable page sections
  three/       the hero's WebGL field (lazy-loaded, client only)
  ui/          reveal, heading, button, label primitives
lib/
  products.ts  PRODUCT REGISTRY  ← edit this to add or change products
  site.ts      contact details, social links, nav
```

## Adding a product

Everything about a product lives in one entry in `lib/products.ts`. Copy an
existing entry, change the fields marked `EDIT`, and set `placeholder: false`.
The home showcase, the index page, the footer links and `/products/<slug>`
all pick it up — no other file changes.

To use real screenshots, drop them in `public/products/<slug>/` and list them
in the entry's `shots` array. Any product with a screenshot shows it inside the
device frame instead of the abstract animated visual.

## Still to fill in

These carry deliberate placeholder copy — no capability, metric or claim has
been invented:

- `lib/products.ts` — all three products (names, descriptions, capabilities,
  use cases, steps, screenshots).
- `lib/site.ts` — email, phone, address, social URLs, production domain.
- `app/legal/privacy` and `app/legal/terms` — need your legal counsel.
- `app/about/page.tsx` — the `story` array (history, team, milestones).
- `components/sections/ContactForm.tsx` — currently composes a `mailto:`;
  swap `handleSubmit` for a POST to your endpoint when one exists.

## Design system

Tokens live in `app/globals.css` under `@theme`. The palette is taken from the
logo: deep ink background, with blue / teal / amber / violet as the four accents
(the four figures in the mark). Display type is Outfit, body is Figtree.

Motion respects `prefers-reduced-motion` throughout: the WebGL field freezes
and switches to on-demand rendering, and every reveal renders in its final
state.

## The hero: "order, propagating"

`components/three/HeroScene.tsx` draws ~17k particles (9k on phones) twice —
once sharp, once as a soft bloom underneath — plus a wireframe of the four
orbits. Each particle carries two positions: a drifting home in a cloud, and
an ordered target forming a crystalline core inside the four orbits of the
logo.

The cycle:

- **On load** the field arrives scattered and already ordered, gathers inward
  into the mark over ~2 seconds, holds, then releases into drift.
- **Every 5.6 seconds** a front expands outward from the centre. Behind it
  particles snap to their ordered position and the orbit wireframe ignites;
  then it dissolves back into drift. Ordered points get *finer*, not larger —
  chaos is soft and diffuse, order is precise.
- **Clicking anywhere in the hero** fires another front from that point, up to
  three at once.

The four coloured bodies ride the same orbits the particles snap onto, and
tint whatever is near them.

All of it runs in the vertex shader — the only per-frame CPU work is four
orbit positions and a handful of uniforms. Knobs worth knowing:

- timings: the `INTRO_*` and `CYCLE` constants at the top of the file
- front speed and dwell: the `wave()` function
- drift vs. ordered brightness: the `body` term in the field fragment shader
- bloom strength: `uSizeMul` on the bloom material and its `body` term
- size and placement on screen: the camera distance, and the canvas wrapper's
  inset classes in `components/sections/Hero.tsx`
