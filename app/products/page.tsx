import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products, accentSoft } from "@/lib/products";
import { PageHeader } from "@/components/sections/PageHeader";
import { ProductVisual } from "@/components/sections/ProductVisual";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Rise } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our products",
  description:
    "Products from KVMSLabs: applications, web applications, software and tools, each built to take something difficult and make it easier.",
};

export default function ProductsIndex() {
  return (
    <>
      <PageHeader
        label="Our products"
        lines={["Products built", "to be used."]}
        intro="Everything here started as something that was harder than it needed to be. We build applications, web applications, software and tools, we keep them maintained after release, and each one is meant to be useful on its own."
      />

      {/* The section spans the viewport so its tonal band does; `shell`
          belongs on the inner wrapper that holds the content to its column. */}
      <section className="py-20 lg:py-28">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
          {products.map((p, i) => (
            <Rise key={p.slug} delay={(i % 2) * 0.1}>
              <article className="group flex h-full flex-col">
                <Link href={`/products/${p.slug}`} className="block">
                  <ProductVisual product={p} />
                </Link>
                <div className="mt-7 flex flex-1 flex-col">
                  <h2 className="font-display text-[28px] font-light tracking-[-0.025em] text-paper">
                    <Link href={`/products/${p.slug}`} className="ulink">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-[15px] text-muted/90">{p.tagline}</p>
                  <p className="measure mt-4 text-[16px] leading-[1.7] text-muted">
                    {p.summary}
                  </p>
                  <Link
                    href={`/products/${p.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-paper"
                  >
                    Explore {p.name}
                    <ArrowUpRight
                      size={16}
                      style={{ color: accentSoft }}
                      className="transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </article>
            </Rise>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
