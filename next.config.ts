import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* GitHub Pages serves static files only, so `next build` writes the whole
     site to `out/` as plain HTML, CSS and JS. That rules out anything that
     needs a server at request time: Route Handlers reading the request,
     Server Actions, redirects/rewrites/headers in this file, and the default
     `next/image` optimizer. */
  output: "export",
  /* `/about` is written as `about/index.html`. Without this it is `about.html`
     beside an `about/` folder of prefetch data, and a static host has to
     guess which of the two `/about` means. */
  trailingSlash: true,
  /* No optimizer on a static host: `<Image>` serves `src` as-is, so point it
     at files that are already the size they are drawn at. */
  images: { unoptimized: true },
  /* `cacheComponents` (and `partialPrefetching`, which needs it) are off: they
     only pay off with a server behind the site, and they refuse the
     `dynamic = "force-static"` that static export demands on robots.txt and
     sitemap.xml. Nothing here uses `"use cache"`, so every page still
     prerenders exactly as before. */
  reactCompiler: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
