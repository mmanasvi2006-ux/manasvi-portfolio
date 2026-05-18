import sharp from "sharp";
import { readdir, mkdir, unlink } from "node:fs/promises";
import path from "node:path";

const PHOTOS_DIR = path.resolve("public/photos");
const OUT_FILE   = path.resolve("contact-sheet.jpg");

const THUMB_W = 280;
const THUMB_H = 200;
const PAD     = 6;
const LABEL_H = 22;
const COLS    = 8;

const files = (await readdir(PHOTOS_DIR))
  .filter((f) => /\.(jpe?g|heic|png)$/i.test(f))
  .sort();

// 1. convert HEIC -> JPG (delete original on success)
for (const f of files.slice()) {
  if (!/\.heic$/i.test(f)) continue;
  const src = path.join(PHOTOS_DIR, f);
  const dst = path.join(PHOTOS_DIR, f.replace(/\.heic$/i, ".jpg"));
  try {
    await sharp(src).jpeg({ quality: 90 }).toFile(dst);
    await unlink(src);
    console.log(`heic -> jpg: ${f}`);
    // refresh list
    const idx = files.indexOf(f);
    files[idx] = path.basename(dst);
  } catch (err) {
    console.warn(`HEIC convert FAILED for ${f}: ${err.message}`);
  }
}

files.sort();

// 2. build labelled thumbnails
const tiles = [];
for (let i = 0; i < files.length; i++) {
  const f = files[i];
  const src = path.join(PHOTOS_DIR, f);
  try {
    const thumb = await sharp(src)
      .rotate() // honor EXIF orientation
      .resize(THUMB_W, THUMB_H, { fit: "cover" })
      .toBuffer();

    // SVG label band
    const label = `<svg width="${THUMB_W}" height="${LABEL_H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="black" opacity="0.7"/>
      <text x="6" y="16" font-family="monospace" font-size="13" fill="white">${i + 1}. ${f}</text>
    </svg>`;

    const tile = await sharp({
      create: { width: THUMB_W, height: THUMB_H + LABEL_H, channels: 3, background: "#222" },
    })
      .composite([
        { input: thumb, top: 0, left: 0 },
        { input: Buffer.from(label), top: THUMB_H, left: 0 },
      ])
      .jpeg({ quality: 85 })
      .toBuffer();

    tiles.push({ buf: tile, name: f });
  } catch (err) {
    console.warn(`thumb FAILED for ${f}: ${err.message}`);
  }
}

console.log(`tiles ready: ${tiles.length}`);

// 3. compose into grid
const rows = Math.ceil(tiles.length / COLS);
const tileW = THUMB_W + PAD;
const tileH = THUMB_H + LABEL_H + PAD;
const W = COLS * tileW + PAD;
const H = rows * tileH + PAD;

const composites = tiles.map((t, i) => ({
  input: t.buf,
  top:  Math.floor(i / COLS) * tileH + PAD,
  left: (i % COLS) * tileW + PAD,
}));

await sharp({
  create: { width: W, height: H, channels: 3, background: "#111" },
})
  .composite(composites)
  .jpeg({ quality: 80 })
  .toFile(OUT_FILE);

console.log(`wrote ${OUT_FILE}  (${W} x ${H})`);
