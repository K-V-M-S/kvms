import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { site } from "@/lib/site";

/* The share card. There was no `og:image` at all, so every link to the site
   posted as a block of grey text, which is the first thing a juror or a
   visitor sees and the one piece of the design that was never designed.

   It is drawn from the site's own tokens rather than exported from a design
   file, so it cannot drift away from the pages it represents: the ink
   background with the same tone shift as `.panel`, one accent hairline, the
   wordmark in Outfit Light and the line underneath in Figtree. Outfit and
   Figtree are committed next to this file because satori cannot read the
   woff2 that `next/font` fetches, and a build should not depend on a font
   request succeeding. */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#04060e";
const INK_3 = "#0c1226";
const LINE = "#1a2340";
const PAPER = "#eef2fb";
const MUTED = "#8894b4";
const ACCENT = "#1c7cf0";

const dir = join(process.cwd(), "app/_og");
const [display, body] = await Promise.all([
  readFile(join(dir, "Outfit.ttf")),
  readFile(join(dir, "Figtree.ttf")),
]);

export function card() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          /* The same 160deg tone shift the panels use: one neutral, two
             steps, no hue travel. */
          backgroundImage: `linear-gradient(160deg, ${INK_3}, ${INK} 62%)`,
          padding: "72px 80px",
          fontFamily: "Figtree",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{ width: 28, height: 3, borderRadius: 2, background: ACCENT }}
          />
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.01em",
              color: MUTED,
            }}
          >
            {site.url.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Outfit",
              fontWeight: 300,
              fontSize: 128,
              letterSpacing: "-0.04em",
              color: PAPER,
              lineHeight: 1,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 34,
              lineHeight: 1.35,
              letterSpacing: "-0.01em",
              color: MUTED,
              maxWidth: 820,
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            borderTop: `1px solid ${LINE}`,
            paddingTop: 24,
            fontSize: 20,
            color: MUTED,
          }}
        >
          <span>Applications</span>
          <span style={{ color: LINE }}>/</span>
          <span>Web applications</span>
          <span style={{ color: LINE }}>/</span>
          <span>Software and tools</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: display, style: "normal", weight: 300 },
        { name: "Figtree", data: body, style: "normal", weight: 400 },
      ],
    }
  );
}
