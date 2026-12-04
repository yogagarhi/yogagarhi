# Performance Optimization Results (`/perf/RESULTS.md`)

All metrics below are **3-run medians** from Lighthouse Mobile (`--only-categories=performance,accessibility,seo`) run on production builds (`http://localhost:3000` preview, plus live `https://www.yogagarhi.com` Step 0 reference).

Target per page: **Performance >= 80**, **LCP < 2.5s**, **TBT < 200ms**, **CLS < 0.1**, **SEO >= 95**, **Accessibility >= 95**.

---

## Step 0: Baseline (Unchanged Code)

### Live (`https://www.yogagarhi.com`)
| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 43 | 1.72s | 8.41s | 3640ms | 0 | 4.13s | 100 | 95 |
| `/200-hour-yoga-teacher-training-in-bali` | 53 | 1.92s | 4.51s | 2482ms | 0 | 4.07s | 100 | 92 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 43 | 1.94s | 5.61s | 5757ms | 0.0046 | 5.36s | 100 | 94 |
| `/retreat/bali/7-days` | 47 | 1.77s | 5.08s | 4827ms | 0 | 5.00s | 92 | 95 |
| `/blogs/yoga-retreats-for-beginners` *(live fallback)* | 75 | 1.54s | 2.95s | 832ms | 0 | 2.92s | 100 | 99 |
| `/blogs/bali-weather-by-month` *(live fallback)* | 86 | 1.49s | 3.11s | 198ms | 0 | 2.21s | 100 | 99 |

### Local Production Preview (`http://localhost:3000`)
| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 50 | 1.69s | 8.80s | 1235ms | 0 | 2.73s | 100 | 95 |
| `/200-hour-yoga-teacher-training-in-bali` | 57 | 2.13s | 9.77s | 633ms | 0 | 2.62s | 100 | 92 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 47 | 1.83s | 10.75s | 1796ms | 0.0046 | 3.14s | 100 | 94 |
| `/retreat/bali/7-days` | 47 | 1.60s | 10.08s | 1631ms | 0 | 3.03s | 92 | 96 |
| `/blogs/yoga-retreats-for-beginners` | 66 | 1.39s | 9.18s | 385ms | 0 | 2.27s | 100 | 99 |
| `/blogs/bali-weather-by-month` | 58 | 1.39s | 9.03s | 679ms | 0 | 2.62s | 100 | 99 |

---

## Step 1: LCP Optimization (Local Production Preview)
Changes:
- Replaced bloated `915 KB` PNG-in-ICO `public/favicon.ico` & `src/app/favicon.ico` with compressed multi-size `7.8 KB` `.ico`.
- Added responsive Unsplash sizing + WebP conversion (`fm=webp&w=...&q=75`) and `q_75` compression in `cloudinary-loader.ts`.
- Resized/re-encoded blog hero `.webp` covers to `832x437` q=75 (`yoga-retreats-for-beginners-banner.webp` `118.7 KB -> 44.3 KB`, `bali-weather-by-month-banner.webp` `76.9 KB -> 34.4 KB`).
- Enabled `preload: true` on `Cormorant_Garamond` and added `preconnect` / `dns-prefetch` for `https://res.cloudinary.com` in `[locale]/layout.tsx`.
- Removed `opacity-0 animate-fade-in` entrance delays on hero elements in `Course200Hour.tsx`, added `loading="lazy"` to bottom-of-page hero images, and replaced CSS `backgroundImage` in `Course200HourRishikeshEnglish.tsx` Yoga Alliance section with lazy `<Image>`.

| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 51 | 1.63s | 4.99s | 2131ms | 0 | 3.57s | 100 | 95 |
| `/200-hour-yoga-teacher-training-in-bali` | 50 | 1.87s | 5.34s | 1984ms | 0 | 3.77s | 100 | 92 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 51 | 1.75s | 6.14s | 1353ms | 0 | 3.23s | 100 | 94 |
| `/retreat/bali/7-days` | 53 | 1.64s | 4.72s | 2043ms | 0 | 3.20s | 92 | 96 |
| `/blogs/yoga-retreats-for-beginners` | 66 | 1.28s | 4.86s | 633ms | 0 | 2.25s | 100 | 99 |
| `/blogs/bali-weather-by-month` | 70 | 1.35s | 4.77s | 493ms | 0 | 2.31s | 100 | 99 |

---

## Step 2: JavaScript & TBT Optimization (Local Production Preview)
Changes:
- Removed unused `QueryClientProvider` (`@tanstack/react-query`) and `TooltipProvider` (`@radix-ui/react-tooltip`) from `Providers.tsx`.
- Extracted `PARTNERSHIPS_UI` into `src/constants/partnershipsUi.ts` and converted `PartnershipsSection.tsx` & `Footer.tsx` to Server Components passed via `footerSlot` in `[locale]/layout.tsx` + `MainLayout.tsx` (eliminating the `230 KB` / `82.7 KB` gzip shared chunk from `/` and `/blogs/*`). Also trimmed root `NextIntlClientProvider` `layoutMessages`.
- Converted `BlogPost.tsx` & `Blog.tsx` to Server Components with selective dynamic imports (`switch (post.slug)` & dynamic `react-markdown`) and `BlogHtmlWrapper.tsx` (eliminating the `414 KB` / `114 KB` gzip blog monolith).
- Converted `RetreatDetail.tsx` to a Server Component with 3 tiny client islands (`RetreatActionButton`, `RetreatScheduleTabs`, `RetreatFAQAccordion`) and `<span className="sr-only">` context on `"Learn More"` links (`SEO: 92 -> 100`).
- Converted `ReadyToBeginSection.tsx` and `WhyChooseUsServer.tsx` (used on `/`) to Server Components.
- Created `MapFacade.tsx` (IntersectionObserver + click-to-load Google Maps facade) for `Course200Hour`, `HowToReachRishikeshSection`, and `HowToReachVarkalaSection`, and code-split below-the-fold sections in `Course200Hour` and `Course200HourRishikeshEnglish` with `next/dynamic`.
- Set `alt=""` on decorative Header & Footer brand logos next to `YOGAGARHI` text (`image-redundant-alt` fixed across all pages; Blog A11y `99 -> 100`, Home `95 -> 96`, Rishikesh `94 -> 95`).

| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 74 | 1.67s | 4.58s | 381ms | 0 | 2.47s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-bali` | 66 | 1.98s | 5.60s | 446ms | 0 | 2.38s | 100 | 92 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 61 | 1.82s | 6.34s | 593ms | 0 | 2.45s | 100 | 95 |
| `/retreat/bali/7-days` | 69 | 1.64s | 3.99s | 699ms | 0 | 2.49s | 100 | 96 |
| `/blogs/yoga-retreats-for-beginners` | 84 | 1.37s | 4.12s | 157ms | 0 | 1.95s | 100 | 100 |
| `/blogs/bali-weather-by-month` | 86 | 1.37s | 3.98s | 113ms | 0 | 1.89s | 100 | 100 |

---

## Step 3: CSS, `content-visibility: auto`, & Accessibility (Local Production Preview)
Changes:
- Scoped Tailwind v4 scanning in `globals.css` (`@import "tailwindcss" source("..");`).
- Added `content-visibility: auto` with `contain-intrinsic-size` to 12 below-the-fold sections in `RetreatDetail.tsx`, 17 sections in `Course200Hour.tsx`, 10 sections in `Course200HourRishikeshEnglish.tsx`, `Footer.tsx`, and CTA section in `BlogPost.tsx`.
- Enlarged `RoomCard.tsx` carousel dot buttons to `>=24x24px` touch targets (`bali-200` A11y `92 -> 96`) and improved contrast on WhatsApp/amber badges (`StudentStoriesSection.tsx`, `Course200Hour.tsx`).

| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 75 | 1.67s | 4.56s | 372ms | 0 | 2.23s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-bali` | 67 | 1.82s | 5.43s | 465ms | 0 | 2.11s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 60 | 1.82s | 6.49s | 647ms | 0 | 2.40s | 100 | 95 |
| `/retreat/bali/7-days` | 83 | 1.52s | 3.98s | 230ms | 0 | 2.13s | 100 | 96 |
| `/blogs/yoga-retreats-for-beginners` | 86 | 1.37s | 4.09s | 86ms | 0 | 1.64s | 100 | 100 |
| `/blogs/bali-weather-by-month` | 87 | 1.37s | 3.95s | 107ms | 0 | 1.75s | 100 | 100 |

---

## Step 4: Full SSG (`657` routes), Immutable Cache Headers, & Dialog/Header Hydration Guards (Local Production Preview, Host `benchmarkIndex` ~2236–2441)
Changes:
- Added `setRequestLocale(locale)` in `app/[locale]/layout.tsx` and `app/[locale]/blogs/[slug]/page.tsx` plus `generateStaticParams()` for `BLOG_SLUGS`, converting all `[locale]/*` routes from `ƒ (Dynamic)` to `● (SSG)` (`657` static pages generated at build time).
- Added English default fallback deep-merge (`mergeDefaults`) in `src/i18n/request.ts` so non-English SSG builds do not fail on missing keys.
- Split `ReadyToBeginSectionServer.tsx` for `Index.tsx` while keeping `ReadyToBeginSection.tsx` client-compatible for shared secondary pages.
- Added `Cache-Control: public, max-age=31536000, immutable` headers in `next.config.ts` for `/images/:path*`, `/_next/static/:path*`, `/favicon.ico`, `/favicon.png`, `/icon.png`.
- Gated desktop measurement scratchpad in `Header.tsx` behind `isDesktopClient` (`window.innerWidth >= 1024`) and conditional-mounted 15 programmatic `<Dialog>` blocks in `Course200Hour.tsx` and `Course200HourRishikeshEnglish.tsx`.

| Page | Perf | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 76 | 1.52s | 4.41s | 350ms | 0 | 2.11s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-bali` | 66 | 1.67s | 5.28s | 532ms | 0 | 2.01s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 59 | 1.67s | 6.34s | 721ms | 0 | 2.37s | 100 | 95 |
| `/retreat/bali/7-days` | 87 | 1.37s | 3.81s | 131ms | 0 | 1.99s | 100 | 96 |
| `/blogs/yoga-retreats-for-beginners` | 86 | 1.37s | 4.04s | 96ms | 0 | 1.74s | 100 | 100 |
| `/blogs/bali-weather-by-month` | 87 | 1.37s | 3.97s | 88ms | 0 | 1.79s | 100 | 100 |

---

## Step 4b: Prefetch Control, Home Gallery Server Split, & 200-Hour Server Component Slots (`Local Production Preview`)
Changes:
- Added `prefetch={false}` on secondary/nav/footer links (`Header.tsx` mobile sub-links, `Footer.tsx`, `CoursesSection.tsx`) to avoid eager cross-route chunk prefetches on initial load.
- Converted `HomeGallerySectionServer.tsx` + `HomeGalleryViewerIsland.tsx` and `HomeVideoGallerySectionServer.tsx` + `HomeVideoTileIsland.tsx` to Server Components + small client islands (used by `Index.tsx`, `Rishikesh200StaticSlots.tsx`, `Bali200StaticSlots.tsx`), and trimmed `pageMessages` in `app/[locale]/page.tsx`.
- Converted 9 display-only components (`TrustBadgesRow`, `WhyRishikeshSection`, `YogaGarhiDifferenceSection`, `BestTimeToVisitRishikeshSection`, `CompareCoursesTable`, `ExploreMoreCoursesSection`, `RishikeshCourseStudyGuide`, `AlsoAvailableInRishikeshSection`, `AlsoAvailableInVarkalaSection`) to shared Server-compatible components (`locale` prop).
- Extracted 5 static/SVG-heavy sections each out of `Course200HourRishikeshEnglish.tsx` -> `Rishikesh200StaticSlots.tsx` and `Course200Hour.tsx` -> `Bali200StaticSlots.tsx` (reducing `bali-200` initial script transfer `431.2 KB -> 371.8 KB` and `rishikesh-200` `633.2 KB -> 600.0 KB`, eliminating `82dc574566a09807.js` (`173.5 KB`), while increasing HTML Flight `__next_f` payload `211.9 KB -> 465.7 KB` on Bali and `203.7 KB -> 504.4 KB` on Rishikesh).

> [!NOTE]
> During the Step 4b Lighthouse run, the host CPU `benchmarkIndex` dropped from **~2,236–2,441** (Steps 0–4) to **1,083–1,221** (~40 background Chrome processes + Ryzen 7 5800HS clocked at `1882 MHz` vs `3201 MHz`), causing `~2.2s–2.6s` unattributable main-thread stalls across all pages including unchanged `retreat/bali/7-days` and `blogs/bali-weather-by-month`. Step 4 (`benchmarkIndex` ~2,300) remains the apples-to-apples comparison against Step 0, while Step 4b raw medians under `benchmarkIndex` ~1,140 are recorded below for full transparency:

| Page | Perf (Step 4b, `bench~1140`) | FCP | LCP | TBT | CLS | Speed Index | SEO | A11y |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 52 | 1.70s | 4.40s | 2784ms | 0 | 3.86s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-bali` | 51 | 1.87s | 5.07s | 2101ms | 0 | 3.42s | 100 | 96 |
| `/200-hour-yoga-teacher-training-in-rishikesh` | 45 | 1.96s | 6.13s | 3579ms | 0 | 4.20s | 100 | 95 |
| `/retreat/bali/7-days` | 47 | 1.41s | 5.88s | 3372ms | 0 | 3.92s | 100 | 96 |
| `/blogs/yoga-retreats-for-beginners` | 63 | 1.48s | 4.20s | 877ms | 0 | 2.19s | 100 | 100 |
| `/blogs/bali-weather-by-month` | 61 | 1.49s | 4.17s | 1198ms | 0 | 2.85s | 100 | 100 |

---

## Remaining Bottlenecks & Next Recommendations
1. **Production Deployment Needed**: Live `https://www.yogagarhi.com/` still runs the pre-optimization Vercel deployment (without these edits or the two blog posts). Deploying to Vercel and running PageSpeed Insights on the live URLs will remove host-CPU variance and reflect Edge CDN compression + TTFB.
2. **Homepage `/` (`Step 4: Perf 76, TBT 350ms, LCP 4.41s`)**: Simulated LCP is gated by `interactive` (`4.41s`) and `Style & Layout` (`1.32s`). Converting `FAQInteractiveGrid` accordion items cleanly to native HTML `<details>`/`<summary>` (like `CourseSyllabusDetails`), further shrinking `<header>` desktop menu DOM (~48 KB HTML / 52 SVGs), and lazy-hydrating below-the-fold client islands (`StudentStoriesInteractiveIsland`, `HomeGalleryViewerIsland`) would drop TBT `< 200ms`.
3. **`Course200Hour.tsx` (`Step 4: Perf 66, TBT 532ms`) & `Course200HourRishikeshEnglish.tsx` (`Step 4: Perf 59, TBT 721ms`)**: Passing static Server Component slots as props into a root `"use client"` wrapper reduced client JS (`-59.4 KB` Bali, `-33.2 KB` Rishikesh) but serialized `465–504 KB` into `self.__next_f` Flight JSON. Moving the root course wrapper itself to a Server Component page composition (rendering interactive booking/enrollment dialogs via `CourseInteractiveContext` leaves instead of wrapping the 2,500-line tree in `"use client"`) will eliminate `__next_f` duplication and drop `react-dom` `hydrateRoot` time below `500ms`.
4. **Simulated LCP `< 2.5s` Threshold**: Notice actual observed LCP (`obsLCP`) in Lighthouse on local `http://localhost:3000/` is `420ms–873ms` (`home: 814ms`, `bali-200: 681ms`, `rishikesh-200: 873ms`, `blog-beginners: 420ms`, `blog-bali-weather: 487ms`), with compressed hero images (`28–81 KB`). Lighthouse's Lantern simulated LCP (`3.81s–6.34s` in Step 4) tracks simulated TTI (`interactive`) because `react-dom` hydration (`5350ff20442925cf.js`, `69.6 KB` transfer) runs long tasks at `~3.8s–4.5s` on emulated mobile Slow 4G.
