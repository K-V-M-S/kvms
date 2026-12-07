import { card } from "../_og/card";

/* The share card, written to `out/og.png` at build time and used for both
   `og:image` and `twitter:image` (see the layout's metadata). It is a route
   rather than `opengraph-image.tsx` because static export writes that
   convention to a file with no extension, which GitHub Pages serves as
   `application/octet-stream`: link previews want an image type. */
export const dynamic = "force-static";

export function GET() {
  return card();
}
