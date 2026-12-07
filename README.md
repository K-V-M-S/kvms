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
all pick it up - no other file changes.

To use real screenshots, drop them in `public/products/<slug>/` and list them
in the entry's `shots` array. Any product with a screenshot shows it inside the
device frame instead of the abstract animated visual.

## Still to fill in

These carry deliberate placeholder copy - no capability, metric or claim has
been invented:

- `lib/products.ts` - all three products (names, descriptions, capabilities,
  use cases, steps, screenshots).
- `lib/site.ts` - email, phone, address, social URLs, production domain.
- `app/legal/privacy` and `app/legal/terms` - need your legal counsel.
- `app/about/page.tsx` - the `story` array (history, team, milestones).
- `components/sections/ContactForm.tsx` - currently composes a `mailto:`;
  swap `handleSubmit` for a POST to your endpoint when one exists.

## Animation system

Motion for React (`motion`) does the choreography; Animate UI
(`@animate-ui/react`) supplies the animated primitives that would otherwise be
hand-rolled. The shared vocabulary lives in `lib/motion.ts` - four curves, four
springs, and the variants (`rise`, `lift`, `emerge`, `wipe`, `draw`) that every
section composes from, so the whole site moves as one hand.

`components/motion/MotionRoot.tsx` sets the house defaults and wraps the app in
`MotionConfig reducedMotion="user"`, which snaps every Motion animation to its
end state for anyone who asks for less movement.

Where each library earns its place:

| Where | What |
| --- | --- |
| Hero | word-by-word masked headline and settling intro line, both in CSS rather than Motion (see Performance below), spring pointer parallax on two depth layers, scroll-linked exit (lift + fade + blur), `Magnetic` CTAs, `CursorFollow` hint |
| Product showcase | per-product scroll scenes - spring-smoothed parallax, rotation and scale; copy assembles in sequence; `Tilt` for pointer depth; `Shine` sweep |
| Product visuals | each product has its own arrival: orbit rings draw, stream channels draw then carry traffic, lattice nodes land then link up |
| Navigation | shared-layout marker that travels between links (`layoutId`), `ScrollProgress` reading bar, `AnimatePresence` mobile sheet with staggered items |
| Solutions | Animate UI `Tabs` with a sliding highlight, pinned so scrolling steps through the sectors |
| Who we are | Animate UI Radix `Accordion`, pinned so scrolling opens one commitment at a time |
| Principles | grid fills on the diagonal; hover lifts the cell and warms its own accent |
| Philosophy and page headers | React Bits "PatternWaves" - a lit halftone surface, keyed to each section's accent |
| Contact | `RippleButton`, focus underlines that grow from the centre, `AnimatePresence` on the button label |

Performance notes: everything animates `transform`, `opacity` and `filter`
only; the WebGL hero is lazy-loaded client-side (`next/dynamic`, `ssr: false`);
scroll-linked values are spring-smoothed rather than recomputed per frame in
React; and the point field runs entirely in the vertex shader. Above the fold
is the exception to all of it - see Performance.

## Third-party: React Bits

`components/vendor/reactbits/PatternWaves.tsx` is the "PatternWaves"
background from [React Bits](https://reactbits.dev), vendored unchanged with
its licence alongside it. It is a lit halftone surface that moves like draped
silk and reacts to the pointer.

It runs behind every page header and behind the philosophy section, keyed to
the accent of whatever it sits in. It needs `ogl`, a small public-domain
WebGL library - the only npm dependency any of these backgrounds has asked
for.

Only one field runs per page: the philosophy section takes `background={false}`
on the vision page, where the header already carries one. Two stacked read as
a single field spilling across the divider.

**Licence, worth knowing before this ships:** MIT + Commons Clause. Using it
as part of a website, including commercially, is expressly granted. What the
licence forbids is selling, sublicensing or redistributing the component
itself - alone, bundled, or as a ported version. So this site is fine; turning
the site into a template or starter kit for sale would not be. The full text
sits next to the component in `components/vendor/reactbits/LICENSE.md`.

ESLint ignores `components/vendor/**` so the file stays byte-identical to
upstream and updates stay easy to diff.

## Pinned sections

"Who we are" and "Solutions" hold still while you scroll past them and step
through their content - `components/motion/usePinnedSteps.tsx`.

Scroll position is the only source of truth. The page is never scroll-jacked
or re-timed; the hook just reads how far through the section you are and maps
it to an index. Clicking a step calls `goTo`, which scrolls you there, so a
click and a scroll can never disagree.

One thing worth knowing if you touch this: the accordion and tabs are
controlled by that index, so they must **not** call `goTo` from
`onValueChange`. Doing that makes the component scroll the page that drives
the component, and steps get skipped. Clicks are wired on the triggers
instead.

Both sections size their content block to `--pin-block` (in
`app/globals.css`), so the two read as a pair and neither resizes as its steps
change. Change that one value to resize both.

Pinning is desktop-only and is skipped under reduced motion; on phones both
sections lay out normally and stay tappable. Scroll budget per step is the
second argument to `usePinnedSteps` - keep it short, or the page feels stuck.

The hero canvas stops drawing once it scrolls off screen (an
IntersectionObserver flips the R3F `frameloop` to `never`). Without that it
keeps rendering ~22k points every frame for the whole page, and scrolling
anywhere feels heavy.

## A note on scrolling

`html` deliberately does **not** set `scroll-behavior: smooth`. With it set,
the App Router animates its scroll reset on every navigation, so leaving one
page near the bottom could land you part-way down the next one. Smooth
scrolling is asked for per call instead (`window.scrollTo({ behavior:
"smooth" })` in the pinned-steps hook), which is unaffected.

## Design system

Sections are separated by tone, not by hairlines: `main > section` alternates
between the base ink and `--color-ink-alt`, one shade up, via a single
`nth-of-type` rule in `app/globals.css`. It works on any page whatever the
section order, and a section opts out with `data-surface="base"` (the final
call-to-action does, so the footer always reads as a different shade).
Hairlines are kept only inside components, where they divide rows and cells.

Tokens live in `app/globals.css` under `@theme`. Section labels are small
outlined badges - a filled chip carrying the brand dot, then the label in its
own cell, set in mono caps (`components/ui/SectionLabel.tsx`); each section
picks one of the four accents.

The palette is taken from the
mark (`public/brand/kvmslabs-mark.webp`, transparent so it sits on the dark
background without a tile): deep ink background, with blue / teal / amber / violet as the four accents
(the four figures in the mark). Display type is Outfit, body is Figtree.

Motion respects `prefers-reduced-motion` throughout: the WebGL field freezes
and switches to on-demand rendering, and every reveal renders in its final
state.

## The hero

`components/three/HeroScene.tsx` draws a fine dotted globe with a disc of light
cutting through it. Two populations share one geometry and one draw call (plus
a soft bloom pass underneath):

- a lat/long grid shell (~12k points on desktop), which reads as rings of light
  and is naturally denser toward the rim
- an equatorial disc (~10k points, open at the centre) that shears - inner rings come round faster
  than outer ones, the way a real disc does - running warm amber at the centre
  and violet at the rim

It holds the pose it loads on - nothing drifts it out of position. The pointer
only leans it a little, a few degrees plus a small drift of the whole canvas.
Scrolling is what moves it: the globe turns, and the camera dollies toward it,
so it comes forward as you read past. The disc keeps shearing throughout, so
the object is alive without the framing ever changing on its own.

A third population - about 1.5k dim points scattered through the empty space
around the globe, kept clear of the body itself - gives the hero depth instead
of flat black in the corners. Everything is damped in a frame-rate independent
way, so it trails rather than snaps.

The zoom is a camera dolly, not a CSS scale - perspective opens up as it comes
forward and the points stay crisp instead of being resampled. The pointer
listener sits on the hero element, not the canvas, because the copy sits over
the canvas and would otherwise swallow the events.

A thin band of brightness crosses it every seven
seconds, and clicking anywhere in the hero starts one from that point (up to
three at once). The ripple only changes light, never position, so the form
never breaks - and it is deliberately restrained: it leans the dots toward
white rather than washing them out.

The words sit along the bottom edge, small enough to read as a caption to the
object rather than compete with it - the object gets the whole frame.

All motion is in the vertex shader; per frame the CPU writes a handful of
uniforms and nothing else. Knobs worth knowing:

- size and density: `shellRows` / `shellCols` / `discCount` / `pointScale` in
  the exported component, set separately for phones
- framing: the camera distance, also set separately for phones
- how much the pointer leans it and the scroll turns it: `targetYaw` /
  `targetPitch` in the frame loop, and `k0` beside them for the damping
- how far it comes forward: the `dolly` line in the frame loop (it travels
  from `baseZ` to half of it over one viewport of scroll)
- ambient dust: `dustCount`, and the `isDust` branch of the fragment shader
- ripple cadence, width and speed: `CYCLE` and the `ripple()` function
- how strongly the ripple reads: the `vGlow` terms in the fragment shader (the
  white mix, the alpha boost) and the point-size boost in the vertex shader
- colour: the `u*` colour uniforms (shell dim/lit, disc inner/outer, dust).
  The globe currently runs warm - ember through gold to a warm white - picking
  up the orange figure in the mark

Note: `gl_PointSize` is in device pixels, so it is multiplied by the renderer's
pixel ratio - without that the dots render sub-pixel and the whole thing looks
washed out on retina screens.

## Performance

Measured on a production build (`npm run build && npx next start`), Lighthouse
against `localhost`. Desktop scores 100 across the board; mobile scores 96 with
real applied throttling (4x CPU, Slow 4G) and FCP = LCP = 1.6s.

Two things got it there, and the second one is not obvious.

**The hero shipped invisible.** Motion for React serialises a component's
`initial` state into inline styles during server rendering, so every word of
the h1 and the intro line arrived as
`style="opacity:0;transform:translateY(115%)"`. The text was downloaded and
laid out and still could not paint until React had hydrated - the largest
contentful element on the page was waiting on a bundle. Above the fold the same
movement now runs as a CSS animation (`rise-in` / `settle-in` in
`app/globals.css`, staggered with a `--rise-delay` custom property per word),
so it starts at first paint and needs no JavaScript at all. `Heading` keeps
both engines: pass `immediate` for the CSS path above the fold, and everything
below the fold stays on Motion, where waiting for hydration costs nothing
because the reader has not scrolled there yet.

Worth knowing if you touch this: the space between two words has to sit
*outside* the clipped span. A trailing space at the end of an inline-block adds
no width, the mask's `overflow: hidden` eats it, and the words jam together -
and that space is also the only place the line is allowed to break.

**The canvas was the CPU cost, not the paint cost.** At DPR 2 on a 1440
viewport the hero rendered 5.7M pixels with MSAA on top, for 720ms of blocking
time. Nothing in a point cloud of soft round sprites has a hard edge to alias,
so `antialias` was paying for an artefact the material does not have. The
canvas now caps at `dpr={[1, 1.5]}` on phones and `1.75` on desktop with
`antialias: false`; the shader reads `gl.getPixelRatio()` into `uPixelRatio` and
scales the points by it, so they come out the same size, just cheaper. Blocking
time dropped to 180ms and the globe is indistinguishable.

Reduced motion: the global override in `app/globals.css` zeroes
`animation-delay` as well as `animation-duration`. It has to. An entrance
written as `animation: ... both` holds its `from` frame for the whole length of
its delay, so cutting only the duration leaves staggered content invisible for
the delay and then snaps it in - the one reader who asked for less movement
would get a blank hero.

## Metadata, icons and the share card

- `app/og.png/route.tsx` renders `app/_og/card.tsx`, a 1200x630 card drawn
  from the site's own tokens rather than exported from a design file, so it
  cannot drift away from the pages it represents. The layout points both
  `og:image` and `twitter:image` at `/og.png`. It is a route rather than
  `opengraph-image.tsx` because static export writes that convention to a file
  with no extension, which GitHub Pages serves with the wrong content type.
- Outfit and Figtree are committed as static `.ttf` instances in `app/_og/`.
  satori cannot parse the variable fonts `next/font` fetches, and a build
  should not depend on a font request succeeding.
- Icons are files - `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` -
  which Next finds by name, fingerprints and serves at the size they are drawn
  at. There is deliberately no `icons` key in the layout's metadata: it used to
  point at the full 1254px brand mark, 169KB, downloaded by every page to fill
  a 16px square.
- `alternates: { canonical: "./" }` is relative on purpose. Next resolves it
  against `metadataBase` plus the pathname of the page being rendered, so all
  seventeen routes declare themselves instead of pointing at the home page.
