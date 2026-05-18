import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const PHOTOS_DIR = path.resolve("public/photos");
const THUMB_W = 480;
const THUMB_H = 340;
const PAD     = 10;
const LABEL_H = 32;
const COLS    = 4;
const PER_SHEET = 16;

const files = (await readdir(PHOTOS_DIR))
  .filter((f) => /\.(jpe?g|png)$/i.test(f))
  .sort();

console.log(`${files.length} files`);

for (let sheet = 0; sheet * PER_SHEET < files.length; sheet++) {
  const chunk = files.slice(sheet * PER_SHEET, (sheet + 1) * PER_SHEET);
  const tiles = [];
  for (let i = 0; i < chunk.length; i++) {
    const f = chunk[i];
    const idx = sheet * PER_SHEET + i + 1;
    const src = path.join(PHOTOS_DIR, f);
    const thumb = await sharp(src)
      .rotate()
      .resize(THUMB_W, THUMB_H, { fit: "cover" })
      .toBuffer();
    const label = `<svg width="${THUMB_W}" height="${LABEL_H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="black" opacity="0.85"/>
      <text x="10" y="22" font-family="monospace" font-size="20" font-weight="bold" fill="white">#${idx}  ${f}</text>
    </svg>`;
    const tile = await sharp({
      create: { width: THUMB_W, height: THUMB_H + LABEL_H, channels: 3, background: "#222" },
    })
      .composite([
        { input: thumb, top: 0, left: 0 },
        { input: Buffer.from(label), top: THUMB_H, left: 0 },
      ])
      .jpeg({ quality: 88 })
      .toBuffer();
    tiles.push(tile);
  }

  const rows = Math.ceil(tiles.length / COLS);
  const tileW = THUMB_W + PAD;
  const tileH = THUMB_H + LABEL_H + PAD;
  const W = COLS * tileW + PAD;
  const H = rows * tileH + PAD;
  const composites = tiles.map((buf, i) => ({
    input: buf,
    top:  Math.floor(i / COLS) * tileH + PAD,
    left: (i % COLS) * tileW + PAD,
  }));

  const out = path.resolve(`sheet-${sheet + 1}.jpg`);
  await sharp({
    create: { width: W, height: H, channels: 3, background: "#111" },
  })
    .composite(composites)
    .jpeg({ quality: 85 })
    .toFile(out);
  console.log(`wrote ${out}  (${W} x ${H}, ${tiles.length} tiles)`);
}
