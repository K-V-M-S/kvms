"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { products, accentHex } from "@/lib/products";
import { ProductVisual } from "./ProductVisual";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

/* Each product is a scene, not a card. Scrolling through it moves the visual
 * on its own axis while the copy assembles line by line beside it, and the
 * direction flips product to product so the rhythm never settles. */

const copyGroup = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const copyItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
};

function Slab({ index }: { index: number }) {
  const product = products[index];
  const flip = index % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const soft = useSpring(scrollYProgress, spring.scroll);

  const y = useTransform(soft, [0, 1], [70, -70]);
  const rotate = useTransform(soft, [0, 0.5, 1], [flip ? 4 : -4, 0, flip ? -3 : 3]);
  const scale = useTransform(soft, [0, 0.5, 1], [0.94, 1, 0.96]);
  /* the accent rule above each scene draws itself as the scene arrives */
  const ruleScale = useTransform(scrollYProgress, [0.05, 0.3], [0, 1]);

  const c = accentHex[product.accent];

  return (
    <div
      ref={ref}
      className="relative border-t border-line py-24 first:border-t-0 lg:py-32"
    >
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left"
        style={{
          background: `linear-gradient(90deg, transparent, ${c}66, transparent)`,
          scaleX: reduce ? 1 : ruleScale,
        }}
      />

      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          style={reduce ? undefined : { y, rotateY: rotate, scale }}
          className={`[perspective:1600px] ${flip ? "lg:order-2" : ""}`}
        >
          <ProductVisual product={product} />
        </motion.div>

        <motion.div
          variants={copyGroup}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          className={flip ? "lg:order-1" : ""}
        >
          <motion.div variants={copyItem}>
            <SectionLabel tone={product.accent}>
              {product.placeholder ? "Product slot" : "Product"}
            </SectionLabel>
          </motion.div>

          <Heading
            lines={[product.name]}
            className="display-md mt-5 text-[clamp(32px,4.6vw,54px)] text-paper"
          />

          <motion.p variants={copyItem} className="mt-3 text-[16px] text-muted/90">
            {product.tagline}
          </motion.p>
          <motion.p
            variants={copyItem}
            className="measure mt-6 text-[16.5px] leading-[1.75] text-muted"
          >
            {product.summary}
          </motion.p>

          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {product.capabilities.slice(0, 4).map((cap) => (
              <motion.li
                key={cap.title}
                variants={copyItem}
                className="flex items-baseline gap-3 text-[15px] text-paper/85"
              >
                <motion.span
                  className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full"
                  style={{ background: c }}
                  variants={{
                    hidden: { scale: 0 },
                    show: { scale: 1, transition: spring.snappy },
                  }}
                />
                {cap.title}
              </motion.li>
            ))}
          </ul>

          <motion.div variants={copyItem} className="mt-10 inline-block">
            <Magnetic strength={0.3} range={110} onlyOnHover disableOnTouch>
              <motion.div whileHover="on" initial="off" animate="off">
                <Link
                  href={`/products/${product.slug}`}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-line px-6 py-3.5 text-[15px] font-medium text-paper"
                >
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-left"
                    style={{ background: `${c}1f` }}
                    variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                    transition={{ duration: duration.base, ease: ease.out }}
                  />
                  Explore {product.name}
                  <motion.span
                    variants={{ off: { x: 0, y: 0 }, on: { x: 3, y: -3 } }}
                    transition={spring.snappy}
                    style={{ color: c }}
                  >
                    <ArrowUpRight size={17} />
                  </motion.span>
                </Link>
              </motion.div>
            </Magnetic>
          </motion.div>
        </motion.div>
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
            <Heading
              lines={["Products with a", "reason to exist."]}
              className="display-md mt-6 text-[clamp(34px,5vw,62px)] text-paper"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewOnce}
            transition={{ duration: duration.slow, delay: 0.25, ease: ease.out }}
            className="measure-tight text-[16.5px] leading-[1.7] text-muted lg:pb-3"
          >
            Each product solves one problem well, and shares a common
            foundation of security, intelligence and open interoperability with
            the rest.
          </motion.p>
        </div>
      </div>

      <div className="mt-20">
        {products.map((p, i) => (
          <Slab key={p.slug} index={i} />
        ))}
      </div>
    </section>
  );
}
