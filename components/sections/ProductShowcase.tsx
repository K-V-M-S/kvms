"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { products, accentHex } from "@/lib/products";
import { ProductVisual } from "./ProductVisual";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

function Slab({ index }: { index: number }) {
  const product = products[index];
  const flip = index % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.97]);
  const c = accentHex[product.accent];

  return (
    <div
      ref={ref}
      className="relative border-t border-line py-24 first:border-t-0 lg:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${c}55, transparent)`,
        }}
      />
      <div
        className={`shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
          flip ? "" : ""
        }`}
      >
        <motion.div
          style={reduce ? undefined : { y, scale }}
          className={flip ? "lg:order-2" : ""}
        >
          <ProductVisual product={product} />
        </motion.div>

        <div className={flip ? "lg:order-1" : ""}>
          <p className="flex items-center gap-2.5 text-[14px] text-muted">
            <span
              className="h-[6px] w-[6px] rounded-full"
              style={{ background: c }}
            />
            {product.placeholder ? "Product slot" : "Product"}
          </p>

          <AnimatedHeading
            lines={[product.name]}
            className="display-md mt-5 text-[clamp(32px,4.6vw,54px)] text-paper"
          />
          <p className="mt-3 text-[16px] text-muted/90">{product.tagline}</p>
          <p className="measure mt-6 text-[16.5px] leading-[1.75] text-muted">
            {product.summary}
          </p>

          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {product.capabilities.slice(0, 4).map((cap) => (
              <li
                key={cap.title}
                className="flex items-baseline gap-3 text-[15px] text-paper/85"
              >
                <span
                  className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full"
                  style={{ background: c }}
                />
                {cap.title}
              </li>
            ))}
          </ul>

          <Link
            href={`/products/${product.slug}`}
            className="group mt-10 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-[15px] font-medium text-paper transition-all duration-400 hover:-translate-y-px"
            style={{ ["--tw-ring-color" as string]: c }}
          >
            Explore {product.name}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: c }}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  return (
    <section id="products" className="relative border-t border-line">
      <div className="shell pt-28 lg:pt-36">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel tone="teal">What we build</SectionLabel>
            <AnimatedHeading
              lines={["Products with a", "reason to exist."]}
              className="display-md mt-6 text-[clamp(34px,5vw,62px)] text-paper"
            />
          </div>
          <p className="measure-tight text-[16.5px] leading-[1.7] text-muted lg:pb-3">
            Each product solves one problem well, and shares a common
            foundation of security, intelligence and open interoperability with
            the rest.
          </p>
        </div>
      </div>

      <div className="mt-20">
        {products.map((_, i) => (
          <Slab key={products[i].slug} index={i} />
        ))}
      </div>
    </section>
  );
}
