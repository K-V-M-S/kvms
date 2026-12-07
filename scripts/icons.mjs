/* Regenerates the three app icons from the brand mark.
 *
 *   node scripts/icons.mjs
 *
 * Two decisions are baked in here rather than left to whoever runs it next:
 *
 * The master is trimmed first. `kvmslabs-mark.webp` is 1254x1254 with the
 * figures occupying 827x887 of it, so a third of every icon was empty padding
 * and the mark rendered a third smaller than the canvas it was given.
 *
 * The mark sits on a paper tile, not on transparency. At 16px the ring's white
 * interior is most of the glyph, so a transparent icon inherits the tab bar:
 * legible on a light one, a muddy smear of four colours on a dark one. A fixed
 * paper ground makes the tab icon the same thing in both themes - and it is
 * the ground the mark was drawn for.
 */
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const MASTER = "public/brand/kvmslabs-mark.webp";
const PAPER = "#eef2fb"; // --color-paper
const INSET = 0.0625; // 1px at 16, 3px at 48

const master = await sharp(await readFile(MASTER)).trim({ threshold: 1 }).toBuffer();

/** The mark centred on a paper square of `size`, as a PNG buffer. */
async function tile(size) {
  const inner = Math.round(size * (1 - INSET * 2));
  const mark = await sharp(master)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  const offset = Math.round((size - inner) / 2);
  return sharp({ create: { width: size, height: size, channels: 4, background: PAPER } })
    .composite([{ input: mark, top: offset, left: offset }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** An .ico wrapping PNG entries - supported everywhere since IE11. */
function ico(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(entries.length, 4);

  let offset = 6 + entries.length * 16;
  const dir = entries.map(({ size, png }) => {
    const e = Buffer.alloc(16);
    e[0] = size === 256 ? 0 : size; // 0 means 256
    e[1] = size === 256 ? 0 : size;
    e[2] = 0; // palette
    e[3] = 0; // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });

  return Buffer.concat([header, ...dir, ...entries.map((e) => e.png)]);
}

const icoSizes = [16, 32, 48];
const entries = await Promise.all(
  icoSizes.map(async (size) => ({ size, png: await tile(size) }))
);
await writeFile("app/favicon.ico", ico(entries));

/* `icon.png` is what Next serves to anything that prefers a PNG, and what a
   browser uses to install the site. `apple-icon.png` is the iOS home screen,
   which never honours transparency - both get the same tile. */
await writeFile("app/icon.png", await tile(192));
await writeFile("app/apple-icon.png", await tile(180));

console.log(
  `favicon.ico (${icoSizes.join(", ")}), icon.png (192), apple-icon.png (180)`
);
