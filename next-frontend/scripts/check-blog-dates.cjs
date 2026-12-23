/**
 * Fails the build if a blog post has a publish or modified date later than today,
 * or if the /blogs card and the post itself show different dates.
 * Checks: Blog.tsx (cards), BlogPost.tsx (posts, JSON-LD, meta) and the /blogs URLs in sitemap.ts.
 * "Today" is the date in India, where posts are published (Vercel builds run in UTC).
 */
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "src");
const read = (rel) => fs.readFileSync(path.join(SRC, rel), "utf8");
const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
const today = iso.format(new Date());
const errors = [];

// "December 23, 2026" or "2026-12-23..." -> "2026-12-23"
function toIso(value) {
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const d = new Date(`${value} 12:00 UTC`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

function check(where, slug, field, value) {
  const day = toIso(value);
  if (!day) errors.push(`${where}: ${slug} has an unreadable ${field} "${value}"`);
  else if (day > today) errors.push(`${where}: ${slug} has a future ${field} "${value}" (today is ${today})`);
}

// Each post object starts with a two-space "{" followed by its title.
function posts(rel) {
  const found = new Map();
  for (const block of read(rel).split(/\r?\n  \{\r?\n(?=    title: )/).slice(1)) {
    const slug = /^    slug: "([^"]+)"/m.exec(block)?.[1];
    if (!slug) continue;
    const dates = {};
    for (const [, field, value] of block.matchAll(/^    (date|datePublished|dateModified): "([^"]+)"/gm)) dates[field] = value;
    if (!dates.date) errors.push(`${rel}: ${slug} has no date`);
    for (const [field, value] of Object.entries(dates)) check(rel, slug, field, value);
    found.set(slug, dates);
  }
  if (!found.size) errors.push(`${rel}: no blog posts found, update scripts/check-blog-dates.cjs`);
  return found;
}

const cards = posts("components/pages/Blog.tsx");
const articles = posts("components/pages/BlogPost.tsx");
for (const [slug, { date }] of cards) {
  const article = articles.get(slug);
  if (!article) errors.push(`${slug} is on /blogs but not in BlogPost.tsx`);
  else if (article.date !== date) errors.push(`${slug}: /blogs card says "${date}", the post says "${article.date}"`);
}

const sitemap = [...read("app/sitemap.ts").matchAll(/\/blogs\/([a-z0-9-]+)',\s*lastModified: new Date\('([^']+)'\)/g)];
if (!sitemap.length) errors.push("app/sitemap.ts: no blog URLs found, update scripts/check-blog-dates.cjs");
for (const [, slug, value] of sitemap) check("app/sitemap.ts", slug, "lastmod", value);

if (errors.length) {
  console.error(`[check-blog-dates] ${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`[check-blog-dates] ${articles.size} posts, no date later than ${today}`);
