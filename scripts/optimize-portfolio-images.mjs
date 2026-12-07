#!/usr/bin/env node
/**
 * Creates web-sized copies of portfolio photos for the project carousels.
 * Originals stay untouched; output goes to src/assets/portfolio/<project>/web/NN.jpg
 * (numbered in the order listed below, which is the carousel order).
 *
 * Usage: node scripts/optimize-portfolio-images.mjs
 */
import { mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const base = join(root, "src/assets/portfolio");
const MAX_EDGE = 2000;

const sets = {
  "taj-nashik": [
    "taj-nashik-main.jpg",
    ...Array.from({ length: 13 }, (_, i) => `taj-nashik-${i + 1}.jpg`),
  ],
  "taj-pune": [
    "hq/lobby-b-336-main.jpg",
    "hq/lobby-a-216.jpg",
    "hq/boardroom-186.jpg",
    "hq/deli-238.jpg",
    "hq/gym-479-main.jpg",
    "hq/banquet-social-620-1.jpg",
    "hq/banquet-conf-139.jpg",
    "hq/buzz-buffet-266-main.jpg",
    "hq/buzz-b-18.jpg",
    "hq/business-centre-63-main.jpg",
    "hq/bathroom-3.jpg",
    "hq/facade-main-road-358-main.jpg",
    "hq/facade-mall-164-main-light-option.jpg",
  ],
  bafna: Array.from({ length: 10 }, (_, i) => `${String(i + 1).padStart(2, "0")}.JPG`),
  "bank-of-baroda": [
    "IMG_5039-HDR.jpg",
    "IMG_4992-HDR.jpg",
    "IMG_4988-Edit.jpg",
    "IMG_5024-HDR.jpg",
    "IMG_5033-HDR-Edit.jpg",
    "IMG_5009-HDR.jpg",
    "IMG_4977-HDR.jpg",
    "IMG_4953-HDR-3.jpg",
    "IMG_4965-HDR.jpg",
    "IMG_4971-HDR-Edit.jpg",
    "IMG_4998-HDR-Edit.jpg",
    "IMG_5001-HDR-Edit.jpg",
    "IMG_5012-HDR-Edit.jpg",
    "IMG_5021-HDR.jpg",
    "IMG_5051-HDR.jpg",
  ],
};

for (const [project, files] of Object.entries(sets)) {
  const outDir = join(base, project, "web");
  mkdirSync(outDir, { recursive: true });
  for (const [index, file] of files.entries()) {
    const src = join(base, project, file);
    if (!existsSync(src)) {
      console.error(`✗ missing ${project}/${file}`);
      process.exitCode = 1;
      continue;
    }
    const out = join(outDir, `${String(index + 1).padStart(2, "0")}.jpg`);
    const info = await sharp(src)
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, progressive: true, mozjpeg: true })
      .toFile(out);
    console.log(
      `✓ ${project}/${file} → web/${String(index + 1).padStart(2, "0")}.jpg (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`,
    );
  }
}
