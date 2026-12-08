#!/usr/bin/env node
/**
 * Builds the square photo sets shown in each product category's carousel on /products.
 * Sources: the original category image in src/assets, plus the client's Drive folders
 * in tmp/drive-products. Brochure pages are cropped to just their photo (`crop`), so no
 * brochure text ends up in the square. Output: src/assets/products/catalog/<slug>/NN.jpg,
 * numbered in carousel order.
 *
 * Usage: node scripts/optimize-product-images.mjs
 */
import { mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const assets = join(root, "src/assets");
const drive = join(root, "tmp/drive-products");
const outBase = join(assets, "products/catalog");
const EDGE = 1200;

const page = (n) => `TINS-2026 (1) (2)_page_${n}.jpg`;
const chair = (time) => `Dining chair/ChatGPT Image Aug 14, 2026, ${time} PM.png`;

/** Each entry: [path, optional crop {left, top, width, height}]. Relative to drive/ unless it starts with "@/". */
const sets = {
  "sofas-and-corner": [
    ["@/product-sofa.jpg"],
    [`Sofa/${page(30)}`],
    [`Sofa/${page(33)}`],
    [`Sofa/${page(5)}`],
    [`Sofa/${page(91)}`],
  ],
  "dining-table": [
    ["@/product-dining.jpg"],
    [`console/${page(62)}`, { left: 960, top: 260, width: 1420, height: 1420 }],
  ],
  "dining-chair": [
    ["@/product-dining-chair.jpg"],
    [chair("06_05_43")],
    [chair("06_06_39")],
    [chair("06_24_41")],
    [chair("06_24_47")],
    [`Dining chair/${page(27)}`, { left: 120, top: 300, width: 950, height: 950 }],
  ],
  "side-table": [["@/product-side-table.jpg"], ["side table/download (25).jpeg"]],
  console: [
    ["@/product-console.jpg"],
    [`console/${page(62)}`, { left: 0, top: 260, width: 1420, height: 1420 }],
    ["console/download (23).jpeg"],
  ],
  "coffee-table": [["@/product-coffee-table.jpg"], ["Centre table/download (21).jpeg"]],
  bed: [
    ["@/product-bed.jpg"],
    [`Bed/${page(51)}`, { left: 230, top: 564, width: 1110, height: 1110 }],
  ],
  "tv-unit": [
    ["@/product-tv-unit.jpg"],
    [`Tv unit/${page(28)}`, { left: 170, top: 152, width: 640, height: 640 }],
  ],
};

rmSync(outBase, { recursive: true, force: true });

for (const [slug, photos] of Object.entries(sets)) {
  const outDir = join(outBase, slug);
  mkdirSync(outDir, { recursive: true });
  for (const [index, [src, crop]] of photos.entries()) {
    const input = src.startsWith("@/") ? join(assets, src.slice(2)) : join(drive, src);
    let image = sharp(input).rotate();
    if (crop) image = image.extract(crop);
    const out = join(outDir, `${String(index + 1).padStart(2, "0")}.jpg`);
    await image
      .resize(EDGE, EDGE, { fit: "cover", position: "centre" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(out);
  }
  console.log(`✓ ${slug}: ${photos.length} photos`);
}
