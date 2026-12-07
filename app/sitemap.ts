import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

/* Required by `output: "export"`: without it the build refuses to write this
   route to a file for GitHub Pages. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  /* Trailing slashes to match `trailingSlash: true`, so every URL here is the
     page's canonical rather than a redirect to it. */
  const routes = ["", "/about", "/products", "/solutions", "/vision", "/contact", "/legal/privacy", "/legal/terms"];
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}/`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
