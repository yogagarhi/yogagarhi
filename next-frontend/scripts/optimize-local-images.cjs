/**
 * Generates resized WebP variants for images served from /public, so the
 * next/image loader (src/utils/cloudinary-loader.ts) can hand phones a small
 * file instead of the full-size original.
 *
 *   public/images/blogs/foo.png  ->  public/_opt/images/blogs/foo.{480,828,1200}.webp
 *
 * Run it after adding or replacing an image:  npm run optimize:images
 * The output is committed. `npm run build` runs it with --check and fails if a
 * variant is missing, so a forgotten run can never ship a broken image.
 *
 * Keep DIRS / FILES / WIDTHS / EXTRA_WIDTHS in sync with OPTIMIZED_LOCAL,
 * OPTIMIZED_WIDTHS and EXTRA_WIDTHS in cloudinary-loader.ts.
 */
const fs = require("fs");
const path = require("path");

const PUBLIC = path.join(__dirname, "..", "public");
const OUT = path.join(PUBLIC, "_opt");
const WIDTHS = [480, 828, 1200];
// Extra small variants for images that are also shown at icon size (a 48px logo
// should not download the 480px file).
const EXTRA_WIDTHS = { "yogagarhi-logo-hd-preview.png": [192] };
const widthsFor = (rel) => [...(EXTRA_WIDTHS[rel] || []), ...WIDTHS];
const DIRS = ["images/blogs", "images/sound-healing", "images/teachers", "images/stock"];
const FILES = [
  "sachin-anatomy-projection.jpg",
  "sachin-ji-instructor.jpg",
  "quiz-trikonasana-a.jpg",
  "quiz-trikonasana-b.jpg",
  "yogagarhi-logo-hd-preview.png",
  "yogagarhi-bali-yoga-students-balinese-dance.jpg",
];
const EXT = /\.(png|jpe?g|webp)$/i;
const check = process.argv.includes("--check");

function sources() {
  const list = [...FILES];
  for (const dir of DIRS) {
    const abs = path.join(PUBLIC, dir);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs)) if (EXT.test(f)) list.push(`${dir}/${f}`);
  }
  return list.filter((rel) => fs.existsSync(path.join(PUBLIC, rel)));
}

// foo.png and foo.webp would collide on foo.480.webp, so the source extension stays in the name.
const outPath = (rel, w) => path.join(OUT, `${rel}.${w}.webp`);

(async () => {
  const todo = [];
  for (const rel of sources()) {
    const srcStat = fs.statSync(path.join(PUBLIC, rel));
    for (const w of widthsFor(rel)) {
      const out = outPath(rel, w);
      if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < srcStat.mtimeMs) todo.push([rel, w, out]);
    }
  }
  if (check) {
    const missing = todo.filter(([, , out]) => !fs.existsSync(out));
    if (missing.length) {
      console.error(`[optimize-local-images] ${missing.length} variant(s) missing, e.g. ${missing[0][0]}.`);
      console.error("Run `npm run optimize:images` and commit public/_opt.");
      process.exit(1);
    }
    console.log("[optimize-local-images] all variants present");
    return;
  }
  if (!todo.length) return console.log("[optimize-local-images] up to date");
  const sharp = require("sharp");
  let bytes = 0;
  for (const [rel, w, out] of todo) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const info = await sharp(path.join(PUBLIC, rel))
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(out);
    bytes += info.size;
  }
  console.log(`[optimize-local-images] wrote ${todo.length} files, ${(bytes / 1048576).toFixed(1)} MB`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
