import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products, getProduct, accentHex } from "@/lib/products";
import { ProductVisual } from "@/components/sections/ProductVisual";
import { CapabilityExplorer } from "@/components/sections/CapabilityExplorer";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.summary };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const c = accentHex[product.accent];
  const index = products.findIndex((p) => p.slug === slug);
  const next = products[(index + 1) % products.length];
  /* Layout personality varies per product so no two pages read alike. */
  const mirrored = index % 2 === 1;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate grain overflow-hidden border-b border-line pb-20 pt-[132px] lg:pb-28 lg:pt-[164px]">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(70% 80% at ${
              mirrored ? "85%" : "15%"
            } 0%, ${c}26, transparent 70%)`,
          }}
        />
        <div className="shell">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[14.5px] text-muted transition-colors hover:text-paper"
          >
            <ArrowLeft size={15} />
            All products
          </Link>

          <div
            className={`mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16`}
          >
            <div className={mirrored ? "lg:order-2" : ""}>
              <SectionLabel tone={product.accent}>
                {product.placeholder ? "Product slot" : "Product"}
              </SectionLabel>
              <AnimatedHeading
                as="h1"
                lines={[product.name]}
                className="display mt-6 text-[clamp(42px,6.4vw,84px)] text-paper"
              />
              <p className="mt-4 text-[17px] text-muted/90">{product.tagline}</p>
              <p className="measure mt-7 text-[17px] leading-[1.75] text-muted">
                {product.summary}
              </p>
              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium text-ink transition-all duration-400 hover:-translate-y-px"
                style={{ background: c === "#f7941e" ? c : "#eef2fb" }}
              >
                Talk to us about {product.name}
                <ArrowRight size={16} className="transition-transform duration-400 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className={mirrored ? "lg:order-1" : ""}>
              <ProductVisual product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-line py-24 lg:py-32">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <h2 className="display-md text-[clamp(28px,3.4vw,42px)] text-paper">
            {product.problem.heading}
          </h2>
          <div>
            <p
              className="measure text-[clamp(20px,2.3vw,28px)] leading-[1.45] text-paper/90"
              style={{ fontFamily: "var(--font-display)", fontWeight: 300, letterSpacing: "-0.02em" }}
            >
              {product.problem.body}
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-line py-24 lg:py-32">
        <div className="shell">
          <div className="mb-14 max-w-2xl">
            <SectionLabel tone={product.accent}>What it does</SectionLabel>
            <AnimatedHeading
              lines={["Capabilities, one", "at a time."]}
              className="display-md mt-6 text-[clamp(30px,4vw,50px)] text-paper"
            />
          </div>
          <CapabilityExplorer product={product} />
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-line py-24 lg:py-32">
        <div className="shell">
          <div className="max-w-2xl">
            <SectionLabel tone={product.accent}>How it works</SectionLabel>
            <AnimatedHeading
              lines={["From input to outcome."]}
              className="display-md mt-6 text-[clamp(30px,4vw,50px)] text-paper"
            />
          </div>

          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {product.flow.map((step, i) => (
              <li key={step} className="relative bg-ink p-8 lg:p-10">
                <span
                  className="font-display text-[13px] tracking-[0.02em]"
                  style={{ color: c }}
                >
                  Step {i + 1}
                </span>
                <p className="mt-5 font-display text-[21px] font-light tracking-[-0.02em] text-paper">
                  {step}
                </p>
                {i < product.flow.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute right-6 top-9 hidden text-muted lg:block"
                  >
                    <ArrowRight size={15} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Use cases */}
      <section className="border-b border-line py-24 lg:py-32">
        <div className="shell">
          <div className="max-w-2xl">
            <SectionLabel tone={product.accent}>Who it is for</SectionLabel>
            <AnimatedHeading
              lines={["Built for the people", "who have to use it."]}
              className="display-md mt-6 text-[clamp(30px,4vw,50px)] text-paper"
            />
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {product.useCases.map((u, i) => (
              <Reveal key={u.who} delay={i * 0.08}>
                <div className="border-t pt-7" style={{ borderColor: c }}>
                  <h3 className="font-display text-[23px] font-light tracking-[-0.02em] text-paper">
                    {u.who}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-muted">
                    {u.what}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Next product */}
      <section className="py-20 lg:py-24">
        <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[14px] text-muted">Next product</p>
            <Link
              href={`/products/${next.slug}`}
              className="ulink mt-2 inline-block font-display text-[clamp(26px,3.4vw,40px)] font-light tracking-[-0.025em] text-paper"
            >
              {next.name}
            </Link>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-[15px] text-paper transition-colors hover:border-blue-soft/60"
          >
            Start a conversation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
