"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Product } from "@/lib/products";
import { accentHex } from "@/lib/products";
import { ProductVisual } from "./ProductVisual";

/** Pick a capability, see it held up next to the product. */
export function CapabilityExplorer({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const c = accentHex[product.accent];
  const cap = product.capabilities[i];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <ul className="border-t border-line">
          {product.capabilities.map((cp, idx) => {
            const on = idx === i;
            return (
              <li key={cp.title} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setI(idx)}
                  aria-pressed={on}
                  className="flex w-full items-center gap-4 py-5 text-left"
                >
                  <span
                    className="h-[7px] w-[7px] shrink-0 rounded-full transition-all duration-500"
                    style={{
                      background: on ? c : "#1a2340",
                      boxShadow: on ? `0 0 16px ${c}` : "none",
                    }}
                  />
                  <span
                    className={`font-display text-[21px] font-light tracking-[-0.02em] transition-colors duration-400 ${
                      on ? "text-paper" : "text-muted"
                    }`}
                  >
                    {cp.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <AnimatePresence mode="wait">
          <motion.p
            key={cap.title}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="measure mt-7 text-[16.5px] leading-[1.75] text-muted"
          >
            {cap.body}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <ProductVisual product={product} />
      </div>
    </div>
  );
}
