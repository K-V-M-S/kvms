"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { Shine } from "@animate-ui/react/primitives/effects/shine";
import type { Product } from "@/lib/products";
import { accentHex } from "@/lib/products";
import { draw, duration, ease, spring } from "@/lib/motion";

/* Each product gets its own visual language and its own way of arriving:
 *   orbit   : rings draw, then bodies take their places
 *   stream  : channels draw left to right, then traffic starts
 *   lattice : nodes land in sequence, then the links connect them
 *
 * The frame tilts under the pointer so the whole thing has depth. A real
 * screenshot, once one exists, replaces the abstract art and keeps the frame. */

export function ProductVisual({ product }: { product: Product }) {
  const c = accentHex[product.accent];
  const shot = product.shots[0];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <figure ref={ref} className="relative">
      <motion.div
        aria-hidden
        className="absolute -inset-12 -z-10 blur-3xl"
        style={{ background: `radial-gradient(50% 50% at 50% 50%, ${c}26, transparent 70%)` }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: duration.cinematic, ease: ease.out }}
      />

      <Tilt maxTilt={7} perspective={1400} transition={spring.soft}>
        <TiltContent>
          <motion.div
            className="relative overflow-hidden rounded-xl border border-line bg-ink-2"
            initial={{ opacity: 0, y: 26, rotateX: 7, scale: 0.97 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
            transition={{ duration: duration.cinematic, ease: ease.out }}
            whileHover={{ borderColor: `${c}66` }}
          >
            <Shine color={c} opacity={0.14} duration={2.2} loop loopDelay={5} deg={32}>
              {/* frame chrome arrives first, then its contents */}
              <motion.div
                className="flex items-center gap-2 border-b border-line px-4 py-3"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: duration.base, delay: 0.15 }}
              >
                {[c, "#1a2340", "#1a2340"].map((dot, i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full"
                    style={{ background: dot }}
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ ...spring.snappy, delay: 0.25 + i * 0.06 }}
                  />
                ))}
                <motion.span
                  className="ml-3 text-[12.5px] text-muted"
                  initial={{ opacity: 0, x: -6 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: duration.base, delay: 0.42 }}
                >
                  {product.name}
                </motion.span>
              </motion.div>

              {shot ? (
                <motion.div
                  className="overflow-hidden"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={inView ? { clipPath: "inset(0% 0 0 0)" } : {}}
                  transition={{ duration: duration.cinematic, delay: 0.3, ease: ease.out }}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1200}
                    height={750}
                    className="h-auto w-full"
                  />
                </motion.div>
              ) : (
                <div className="relative aspect-[16/10] w-full">
                  {product.visual === "orbit" && <OrbitArt color={c} play={inView} />}
                  {product.visual === "stream" && <StreamArt color={c} play={inView} />}
                  {product.visual === "lattice" && <LatticeArt color={c} play={inView} />}
                </div>
              )}
            </Shine>
          </motion.div>
        </TiltContent>
      </Tilt>

      {!shot && (
        <figcaption className="mt-3 text-[12.5px] text-muted/70">
          Visual placeholder. It drops out as soon as a product screenshot is added.
        </figcaption>
      )}
    </figure>
  );
}

/* --- orbit --------------------------------------------------------------- */
function OrbitArt({ color, play }: { color: string; play: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 400 250"
      className="h-full w-full"
      initial="hidden"
      animate={play ? "show" : "hidden"}
    >
      <g transform="translate(200 125)">
        {[40, 70, 100].map((r, i) => (
          <motion.circle
            key={r}
            r={r}
            fill="none"
            stroke={color}
            strokeOpacity={0.24 - i * 0.05}
            variants={draw}
            custom={i * 3}
          />
        ))}
        <motion.g
          animate={play ? { rotate: 360 } : {}}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          style={{ originX: 0, originY: 0 }}
        >
          <circle cx={70} cy={0} r={4} fill={color} />
          <circle cx={-40} cy={0} r={3} fill="#eef2fb" opacity={0.7} />
        </motion.g>
        <motion.g
          animate={play ? { rotate: -360 } : {}}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          style={{ originX: 0, originY: 0 }}
        >
          <circle cx={0} cy={100} r={3.5} fill={color} opacity={0.8} />
        </motion.g>
        <motion.circle
          r={18}
          fill={color}
          opacity={0.14}
          initial={{ scale: 0 }}
          animate={play ? { scale: 1 } : {}}
          transition={{ ...spring.soft, delay: 0.5 }}
        />
        <motion.circle
          r={6}
          fill={color}
          initial={{ scale: 0 }}
          animate={play ? { scale: 1 } : {}}
          transition={{ ...spring.snappy, delay: 0.6 }}
        />
      </g>
    </motion.svg>
  );
}

/* --- stream -------------------------------------------------------------- */
function StreamArt({ color, play }: { color: string; play: boolean }) {
  const lanes = Array.from({ length: 7 });
  return (
    <motion.svg
      viewBox="0 0 400 250"
      className="h-full w-full"
      initial="hidden"
      animate={play ? "show" : "hidden"}
    >
      {lanes.map((_, i) => (
        <motion.path
          key={i}
          d={`M-10 ${32 + i * 30} C 110 ${12 + i * 30}, 250 ${56 + i * 30}, 410 ${26 + i * 30}`}
          fill="none"
          stroke={i % 2 ? color : "#8894b4"}
          strokeOpacity={i % 2 ? 0.55 : 0.2}
          strokeWidth={1.2}
          variants={draw}
          custom={i}
        />
      ))}
      {/* traffic only starts once the channels exist */}
      {lanes.map((_, i) =>
        i % 2 ? (
          <motion.circle
            key={`p${i}`}
            r={2.6}
            fill={color}
            initial={{ opacity: 0 }}
            animate={play ? { opacity: [0, 1, 1, 0], cx: [-10, 410] } : {}}
            transition={{
              duration: 5.5,
              delay: 1.1 + i * 0.5,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: "linear",
            }}
            cy={32 + i * 30}
          />
        ) : null
      )}
      <motion.rect
        x={168}
        y={95}
        width={64}
        height={60}
        rx={8}
        fill="#070b18"
        stroke={color}
        strokeOpacity={0.5}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={play ? { scale: 1, opacity: 1 } : {}}
        transition={{ ...spring.soft, delay: 0.9 }}
        style={{ originX: "200px", originY: "125px" }}
      />
      <motion.circle
        cx={200}
        cy={125}
        r={7}
        fill={color}
        animate={play ? { opacity: [0.3, 1, 0.3] } : {}}
        transition={{ duration: 3.2, repeat: Infinity, ease: ease.inOut }}
      />
    </motion.svg>
  );
}

/* --- lattice ------------------------------------------------------------- */
function LatticeArt({ color, play }: { color: string; play: boolean }) {
  const cols = 9;
  const rows = 6;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) cells.push({ r, c });
  }
  return (
    <motion.svg
      viewBox="0 0 400 250"
      className="h-full w-full"
      initial="hidden"
      animate={play ? "show" : "hidden"}
    >
      {/* links draw after the nodes they join have landed */}
      {cells.map(({ r, c }) => {
        const x = 40 + c * 40;
        const y = 32 + r * 37;
        const order = (r + c) * 0.045;
        return (
          <g key={`l${r}-${c}`}>
            {c < cols - 1 && (
              <motion.line
                x1={x} y1={y} x2={x + 40} y2={y}
                stroke="#1a2340"
                initial={{ pathLength: 0 }}
                animate={play ? { pathLength: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + order, ease: ease.out }}
              />
            )}
            {r < rows - 1 && (
              <motion.line
                x1={x} y1={y} x2={x} y2={y + 37}
                stroke="#1a2340"
                initial={{ pathLength: 0 }}
                animate={play ? { pathLength: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + order, ease: ease.out }}
              />
            )}
          </g>
        );
      })}
      {cells.map(({ r, c }) => {
        const x = 40 + c * 40;
        const y = 32 + r * 37;
        const hot = (r + c) % 5 === 0;
        const order = (r + c) * 0.045;
        return (
          <motion.circle
            key={`n${r}-${c}`}
            cx={x}
            cy={y}
            r={hot ? 3.4 : 1.8}
            fill={hot ? color : "#8894b4"}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              play
                ? hot
                  ? { scale: 1, opacity: [0.25, 1, 0.25] }
                  : { scale: 1, opacity: 1 }
                : {}
            }
            transition={
              hot
                ? {
                    scale: { ...spring.snappy, delay: order },
                    opacity: { duration: 3.2, repeat: Infinity, ease: ease.inOut, delay: order },
                  }
                : { ...spring.snappy, delay: order }
            }
            style={{ originX: `${x}px`, originY: `${y}px` }}
          />
        );
      })}
    </motion.svg>
  );
}
