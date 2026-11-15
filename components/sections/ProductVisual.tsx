import Image from "next/image";
import type { Product } from "@/lib/products";
import { accentHex } from "@/lib/products";

/** Abstract, product-specific visual. Replaced by a real screenshot the
 *  moment one is added to the product's `shots` array. */
export function ProductVisual({ product }: { product: Product }) {
  const c = accentHex[product.accent];
  const shot = product.shots[0];

  return (
    <figure className="relative">
      <div
        aria-hidden
        className="absolute -inset-12 -z-10 blur-3xl"
        style={{ background: `radial-gradient(50% 50% at 50% 50%, ${c}26, transparent 70%)` }}
      />
      <div className="relative overflow-hidden rounded-xl border border-line bg-ink-2">
        {/* frame chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2 w-2 rounded-full" style={{ background: c }} />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-3 text-[12.5px] text-muted">{product.name}</span>
        </div>

        {shot ? (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={1200}
            height={750}
            className="h-auto w-full"
          />
        ) : (
          <div className="relative aspect-[16/10] w-full">
            {product.visual === "orbit" && <OrbitArt color={c} />}
            {product.visual === "stream" && <StreamArt color={c} />}
            {product.visual === "lattice" && <LatticeArt color={c} />}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-12 bg-gradient-to-r from-transparent via-white/[.04] to-transparent"
              style={{ animation: "sheen 7s ease-in-out infinite" }}
            />
          </div>
        )}
      </div>
      {!shot && (
        <figcaption className="mt-3 text-[12.5px] text-muted/70">
          Visual placeholder — drops out as soon as a product screenshot is added.
        </figcaption>
      )}
    </figure>
  );
}

function OrbitArt({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full">
      <g transform="translate(200 125)">
        {[40, 70, 100].map((r, i) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke={color}
            strokeOpacity={0.22 - i * 0.04}
          />
        ))}
        <g className={"spin-cw"}>
          <circle cx={70} cy={0} r={4} fill={color} />
          <circle cx={-40} cy={0} r={3} fill="#eef2fb" opacity={0.7} />
        </g>
        <g className="spin-ccw">
          <circle cx={0} cy={100} r={3.5} fill={color} opacity={0.8} />
        </g>
        <circle r={18} fill={color} opacity={0.14} />
        <circle r={6} fill={color} />
      </g>
    </svg>
  );
}

function StreamArt({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full">
      {Array.from({ length: 7 }).map((_, i) => (
        <path
          key={i}
          d={`M-10 ${32 + i * 30} C 110 ${12 + i * 30}, 250 ${56 + i * 30}, 410 ${26 + i * 30}`}
          fill="none"
          stroke={i % 2 ? color : "#8894b4"}
          strokeOpacity={i % 2 ? 0.55 : 0.2}
          strokeWidth={1.2}
          className="flow"
          style={{ animationDelay: `${i * -1.1}s` }}
        />
      ))}
      <rect x={168} y={95} width={64} height={60} rx={8} fill="#070b18" stroke={color} strokeOpacity={0.5} />
      <circle cx={200} cy={125} r={7} fill={color} className="nodepulse" />
    </svg>
  );
}

function LatticeArt({ color }: { color: string }) {
  const cols = 9;
  const rows = 6;
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const x = 40 + c * 40;
          const y = 32 + r * 37;
          return (
            <g key={`${r}-${c}`}>
              {c < cols - 1 && (
                <line x1={x} y1={y} x2={x + 40} y2={y} stroke="#1a2340" />
              )}
              {r < rows - 1 && (
                <line x1={x} y1={y} x2={x} y2={y + 37} stroke="#1a2340" />
              )}
              <circle
                cx={x}
                cy={y}
                r={(r + c) % 5 === 0 ? 3.4 : 1.8}
                fill={(r + c) % 5 === 0 ? color : "#8894b4"}
                className={(r + c) % 5 === 0 ? "nodepulse" : undefined}
                style={{ animationDelay: `${(r * cols + c) * -0.18}s` }}
              />
            </g>
          );
        })
      )}
    </svg>
  );
}
