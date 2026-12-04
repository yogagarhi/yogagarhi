# Step 0 Performance Baseline (Unchanged Code)

Date: 2026-12-04  
Tooling: Mobile Lighthouse (`--only-categories=performance,accessibility,seo`), 3 runs per page, median reported.  
Note on Live vs Local Production:
- `https://www.yogagarhi.com/` reflects the currently deployed Vercel production build. Two target blog slugs (`/blogs/yoga-retreats-for-beginners` and `/blogs/bali-weather-by-month`) are not deployed to production yet and currently serve the `"Article coming soon"` fallback on live.
- `http://localhost:3000/` (`next build && next start -p 3000`) includes all 6 target pages cleanly and serves as our apples-to-apples preview baseline across optimization steps.

---

## 1. Lighthouse Mobile Medians — Live Production (`https://www.yogagarhi.com`)

| Page | Performance | FCP | LCP | TBT | CLS | Speed Index | SEO | Accessibility | LCP Element |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | 43 | 1.72s | 8.41s | 3640ms | 0 | 4.13s | 100 | 95 | `<img src="https://www.yogagarhi.com/images/hero/hero-mobile-crop-420.avif">` |
| `/200-hour-yoga-teacher-training-in-bali` | 53 | 1.92s | 4.51s | 2482ms | 0 | 4.07s | 100 | 92 | `<img src="https://www.yogagarhi.com/images/hero/hero-mobile-crop-420.avif">` |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 43 | 1.94s | 5.61s | 5757ms | 0.0046 | 5.36s | 100 | 94 | `<img src="https://www.yogagarhi.com/images/hero/hero-mobile-crop-420.avif">` |
| `/retreat/bali/7-days` | 47 | 1.77s | 5.08s | 4827ms | 0 | 5.00s | 92 | 95 | `<p class="text-base sm:text-lg md:text-xl text-stone-700 ...">` |
| `/blogs/yoga-retreats-for-beginners` *(live fallback)* | 75 | 1.54s | 2.95s | 832ms | 0 | 2.92s | 100 | 99 | `<p class="text-muted-foreground mb-8">` |
| `/blogs/bali-weather-by-month` *(live fallback)* | 86 | 1.49s | 3.11s | 198ms | 0 | 2.21s | 100 | 99 | `<p class="text-muted-foreground mb-8">` |

---

## 2. Lighthouse Mobile Medians — Local Production Preview (`http://localhost:3000`)

| Page | Performance | FCP | LCP | TBT | CLS | Speed Index | SEO | Accessibility | LCP Element |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | 50 | 1.69s | 8.80s | 1235ms | 0 | 2.73s | 100 | 95 | `<img src="/images/hero/hero-mobile-crop-420.avif">` |
| `/200-hour-yoga-teacher-training-in-bali` | 57 | 2.13s | 9.77s | 633ms | 0 | 2.62s | 100 | 92 | `<img src="/images/hero/hero-mobile-crop-420.avif">` |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 47 | 1.83s | 10.75s | 1796ms | 0.0046 | 3.14s | 100 | 94 | `<img src="/images/hero/hero-mobile-crop-420.avif">` |
| `/retreat/bali/7-days` | 47 | 1.60s | 10.08s | 1631ms | 0 | 3.03s | 92 | 96 | `<p class="text-base sm:text-lg md:text-xl text-stone-700 ...">` |
| `/blogs/yoga-retreats-for-beginners` | 66 | 1.39s | 9.18s | 385ms | 0 | 2.27s | 100 | 99 | `<img src="/images/blogs/yoga-retreats-for-beginners-banner.webp">` |
| `/blogs/bali-weather-by-month` | 58 | 1.39s | 9.03s | 679ms | 0 | 2.62s | 100 | 99 | `<img src="/images/blogs/bali-weather-by-month-banner.webp">` |

### Key Baseline Root Causes Identified
1. **`favicon.ico` is 892.4 KB (915,316 bytes)** on every page load (`src/app/favicon.ico` & `public/favicon.ico`), consuming ~4.5s of Slow 4G mobile bandwidth (~54% of `totalByteWeight`) and pushing Lighthouse simulated LCP/TTI to ~9s even on lightweight blog pages.
2. **Large shared & route-level client JS payloads:**
   - `2467796f93186880.js` (`230.0 KB` raw / `82.7 KB` gzip) loads on **every single page** (containing multi-locale translation tables such as `courseSectionsTranslations`, `whyLocationTranslations`, etc.).
   - `BlogPost.tsx` (`"use client"`, `9bcf7f05fbf25083.js`, `414.0 KB` raw / `112.5 KB` gzip) bundles every blog post's markdown, `react-markdown`, `remark-gfm`, and all 4 custom blog components into one client chunk (`58 KB` unused JS on blog pages).
   - `Course200Hour.tsx` (`4,895` lines, `"use client"`, `4,500` DOM elements) and `Course200HourRishikeshEnglish.tsx` (`4,423` lines, `"use client"`) hydrate massive static trees synchronously, driving `Style & Layout` (~2.7s–3.0s) and `Script Evaluation` (~1.4s–2.0s).
   - `RetreatDetail.tsx` (`"use client"`, `1,331` lines) uses a `367.1 KB` Unsplash `w=1200` hero URL bypassed by the custom loader, plus `SEO = 92` due to `"Learn More"` generic link text.
3. **Accessibility items below 95 on course pages:**
   - `bali-200` (A11y `92`): `color-contrast`, `image-redundant-alt` (logo alt `"YogaGarhi"` next to `"YOGAGARHI"` text), `target-size` (carousel dots).
   - `rishikesh-200` (A11y `94`): `color-contrast`, `heading-order` (`<h4>` under `<h2>`), `image-redundant-alt`.

---

## 3. Top 10 Largest Client JS Chunks (`next build` / `next experimental-analyze -o`)

*(Note: `@next/bundle-analyzer` was added to `next-frontend/devDependencies` and `next.config.ts` gated by `ANALYZE=true`; `next build --webpack` failed fetching Google Fonts under the environment's local TLS certificate store (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`), whereas Next 16's native Turbopack analyzer `npx next experimental-analyze -o` and `.next/static/chunks` inspection succeeded cleanly.)*

| Rank | Chunk File | Raw Size | Gzip Size | Components / Libraries Inside |
|---:|---|---:|---:|---|
| 1 | `a5e2e585fb58d7bb.js` | 856.8 KB | 225.0 KB | `three`, `@react-three/fiber`, `@react-three/drei` (lazy-loaded on desktop scroll via `SacredGeometryLazy`; not downloaded on mobile initial load) |
| 2 | `9bcf7f05fbf25083.js` | 414.0 KB | 112.5 KB | `BlogPost.tsx` monolithic `"use client"` bundle (`react-markdown`, `remark-gfm`, `micromark`, all inline markdown blog posts + all 4 custom blog components) |
| 3 | `e5449ab56b9b3bcb.js` | 281.8 KB | 90.8 KB | `RetreatDetail.tsx` + retreat data (`retreats.ts`) + enrollment/enquiry dialog hooks |
| 4 | `2467796f93186880.js` | 230.0 KB | 79.6 KB *(82.7 KB HTTP)* | Shared multi-locale UI/section translation dictionaries (`courseSectionsTranslations`, `whyLocationTranslations`, etc.) loaded across all target pages |
| 5 | `5350ff20442925cf.js` | 219.3 KB | 68.3 KB *(69.6 KB HTTP)* | React 19 + `react-dom` + Scheduler + Next.js App Router client runtime (`hydrateRoot`) |
| 6 | `5e844c000b8c378a.js` | 175.8 KB | 38.7 KB | `Course200HourRishikeshEnglish.tsx` + multi-locale `yogaAllianceTranslations` / `next-intl` client data |
| 7 | `37e4565d9e03d8b5.js` | 173.2 KB | 36.6 KB | English/Varkala course page component & syllabus/FAQ translation tables |
| 8 | `cfe3cc88614a4177.js` | 172.6 KB | 36.4 KB | English/Rishikesh 100/300h course component & shared course UI dictionaries |
| 9 | `55b03659a1905273.js` | 171.2 KB | 36.9 KB | `Course200Hour.tsx` (Bali 200hr) + locale tables |
| 10 | `5a99147fdb89a874.js` | 167.1 KB | 35.5 KB | Course template (`CoursePageTemplate.tsx`) + localized curriculum/FAQ data |

---

## 4. Third-Party Scripts, Embeds, CDNs & Fonts

| Resource / Origin | Load Strategy in Baseline | Observed Initial-Load Transfer Size | Observed Main-Thread Time | Notes |
|---|---|---:|---:|---|
| Google Tag Manager (`googletagmanager.com/gtm.js?id=GTM-T9PKFR8P`) | Delayed `5000ms` post-`load` or first user interaction (`delayed-gtm` in `[locale]/layout.tsx`) | 0 KB during initial load window | 0 ms | Properly deferred on initial load; fires after 5s or interaction |
| Google Analytics / Meta Pixel / Clarity | Loaded via GTM (none hardcoded in `<head>`) | 0 KB during initial load window | 0 ms | CSP header allows `googletagmanager.com`, `google-analytics.com`, `connect.facebook.net`, `scripts.clarity.ms` |
| Chat widget (`tail388943.ts.net`) | Removed | 0 KB | 0 ms | Confirmed absent from codebase |
| YouTube (`youtube.com` / `youtube-nocookie.com` / `i.ytimg.com`) | Facade (`WelcomeVideoIsland`, `CourseVideoFacade`, `HomeVideoGallerySection`, `StudentStoriesInteractiveIsland`) | 0 KB on initial viewport | 0 ms | Thumbnails lazy-loaded on scroll/click; iframe mounts only on click (note: `YogaAnatomyMastery.tsx` still has direct iframes, not on target pages) |
| Google Maps (`maps.google.com/maps?...&output=embed`) | Lazy iframe in `HowToReach*Section` / `Course200Hour*` | 0 KB initial (below fold `loading="lazy"`) | 0 ms | Below-the-fold iframe; can still benefit from click/intersection facade |
| Instagram (`instagram.com`) | Static links + local Cloudinary thumbnails | 0 KB (`instagram.com` not requested) | 0 ms | No Instagram embed JS SDK loaded |
| Cloudinary (`res.cloudinary.com`) | Active on `/` (95–135 KB) and `/200-hour-yoga-teacher-training-in-rishikesh` (169.5 KB) via custom loader | 95.1 KB – 169.5 KB | 0 ms | Above-the-fold/eager course/trust images compete with hero; no `<link rel="preconnect" href="https://res.cloudinary.com">` in `<head>` (while `<link rel="preconnect" href="/">` unused warning appears) |
| Unsplash (`images.unsplash.com`) | Active on `/retreat/bali/7-days` (`w=1200&q=80`) | 367.1 KB | 0 ms | Bypasses custom `cloudinary-loader.ts` width sizing (`w=1200` served on mobile 390px) |
| Fonts (`next/font/google`: `Cormorant_Garamond`, `Plus_Jakarta_Sans`) | Self-hosted `/_next/static/media/*.woff2`, `display: "swap"`, `preload: false` | 37.9 KB (1 font) – 71.8 KB (2 fonts) | 0 ms | `Cormorant_Garamond` loads unnecessary weights when not restricted; `globals.css` overrides mobile `body` to `system-ui` |
