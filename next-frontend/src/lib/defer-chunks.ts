/**
 * Defer Next's own JS chunks until the first render is on screen.
 *
 * Why: every page ships ~270 KB (gzip) of JS as <script async> tags in the HTML.
 * The browser downloads all of it in parallel with the CSS, fonts and hero image,
 * so on a slow phone the JS competes for bandwidth with what is needed to paint and
 * Largest Contentful Paint lands about 2 s later than it has to. The HTML is fully
 * server-rendered, so nothing needs that JS in order to appear.
 *
 * How: on the server, every chunk <script> Next would emit is pointed at a tiny
 * loader instead:
 *
 *     <script src="/chunks-v2.js#/_next/static/chunks/abc.js" async></script>
 *
 * The loader (public/chunks-v2.js) reads the chunk URL from the fragment and injects the
 * real <script> tags once the largest paint has happened, or on the first
 * tap / scroll / key press / mouse move, whichever comes first (hard cap 5 s).
 * Crawlers and background tabs get the scripts immediately.
 *
 * If the loader file itself cannot be fetched (blocked, offline, misconfigured),
 * the inline DEFER_CHUNKS_FALLBACK script in <head> loads the real chunks instead.
 * src/app/[locale]/layout.tsx renders it for every normal page. Next's error shell
 * (<html id="__next_error__">, e.g. the not-found page of a locale a course does
 * not exist in) is rendered without our layouts and has no HTML of its own, so the
 * createElement wrap below adds the same script to its <head>.
 *
 * Next has no public hook for this, so the two places that create those tags are
 * wrapped:
 *   1. react-dom's server dispatcher: `preinit` (the root chunks) and `preload`
 *      (the chunk preloads of next/dynamic);
 *   2. `createElement` of the server-components React, which Next uses for the
 *      per-layout / per-page chunk <script> elements.
 *
 * Both are Next/React internals. Everything is feature-detected and wrapped in
 * try/catch: if an upgrade changes them, the wrap silently does nothing and pages
 * ship the stock <script> tags again (slower, never broken). A mix of deferred and
 * stock tags also works, because the loader skips URLs that already have a tag.
 * `npm run build` prints a warning when the prerendered HTML has lost the tags
 * (scripts/check-defer-chunks.cjs).
 *
 * Installed from two places, and both are needed:
 *   - src/app/layout.tsx, for `next build` (the prerendered HTML);
 *   - src/instrumentation.ts, when a server process starts. Next copies
 *     `createElement` at the start of every request, before any layout code has
 *     run, so a patch installed by the layout comes too late for the first page a
 *     fresh process renders, and that page (an ISR regeneration on a cold Vercel
 *     function, for example) would be cached with stock tags.
 *
 * Only active in production builds. Kill switch: DEFER_CHUNKS=0 (needs a redeploy,
 * because prerendered HTML is produced at build time).
 */

/**
 * Must match the file name in /public. Browsers cache that file for a year, so a
 * deployed loader is never edited: copy it to chunks-v3.js, change the copy and
 * this constant, and keep the old file in /public (HTML cached earlier still
 * asks for it). scripts/check-defer-chunks.cjs enforces this at build time.
 *
 * v2 is v1 minified, nothing else: public/chunks-v1.js is the readable source.
 */
const LOADER_PATH = '/chunks-v2.js';

/** A Next JS chunk URL (optionally with an asset prefix and a ?dpl= query). */
const CHUNK_URL = /^[^#]*\/_next\/static\/chunks\/[^?#]+\.js(?:\?[^#]*)?$/;

const PATCHED = Symbol.for('yogagarhi.deferChunks');

/** `id` of the inline fallback <script> (see DEFER_CHUNKS_FALLBACK). */
export const FALLBACK_SCRIPT_ID = 'chunks-fallback';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = any;

function isChunkUrl(src: unknown): src is string {
  return typeof src === 'string' && CHUNK_URL.test(src);
}

function viaLoader(src: string): string {
  return `${LOADER_PATH}#${src}`;
}

/**
 * Inline <head> script: safety net for the loader file. The real chunks are
 * requested directly, exactly like a stock Next page would, when
 *   - a loader tag fails to load after this script has started listening, or
 *   - the page has finished loading and the loader never ran: its request was
 *     blocked or failed before this script could listen (an inline script waits
 *     for the stylesheets above it; a failing request does not wait), or
 *   - the loader has still not run 5 s into the page (its request is hanging).
 * Does nothing otherwise. The loader skips URLs that already have a tag, so a
 * loader that arrives late never loads anything twice.
 */
export const DEFER_CHUNKS_FALLBACK = `(function(w,d){var P=${JSON.stringify(
  `${LOADER_PATH}#`,
)};function u(e){var s=e&&e.getAttribute&&e.getAttribute("src");return s&&s.indexOf(P)===0?s.slice(P.length):""}function l(c){if(!c)return;var a=d.scripts,i=a.length;while(i--)if(a[i].getAttribute("src")===c)return;var s=d.createElement("script");s.src=c;s.async=true;d.head.appendChild(s)}function all(){if(w.__dc)return;var a=d.scripts,n=[],i;for(i=0;i<a.length;i++)n.push(u(a[i]));for(i=0;i<n.length;i++)l(n[i])}w.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="SCRIPT")l(u(t))},true);if(d.readyState==="complete")all();else w.addEventListener("load",all);setTimeout(all,5000)})(window,document);`;

/** Root chunks (`ReactDOM.preinit`) and next/dynamic preloads (`ReactDOM.preload`). */
function patchServerDispatcher(): void {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const reactDom: Loose = require('next/dist/server/route-modules/app-page/vendored/ssr/react-dom');
  const dispatcher: Loose =
    reactDom?.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE?.d;
  if (!dispatcher || typeof dispatcher.X !== 'function' || typeof dispatcher.L !== 'function') {
    return;
  }
  if (dispatcher.X[PATCHED]) return;

  const preinitScript = dispatcher.X;
  const preload = dispatcher.L;

  const X = function (this: unknown, src: unknown, options: Loose) {
    // An integrity hash (experimental.sri) describes the chunk, not the loader: the
    // browser would reject the loader for that tag. Leave such a tag alone.
    const defer = isChunkUrl(src) && !options?.integrity;
    return preinitScript.call(this, defer ? viaLoader(src as string) : src, options);
  };
  const L = function (this: unknown, href: unknown, as: unknown, options: Loose) {
    if (as === 'script' && isChunkUrl(href) && !options?.integrity) {
      // A <link rel="preload"> would download the chunk during the first paint.
      // Load it with the other chunks instead, right after that paint.
      return preinitScript.call(this, viaLoader(href), {
        nonce: options?.nonce,
        crossOrigin: options?.crossOrigin,
      });
    }
    return preload.call(this, href, as, options);
  };
  (X as Loose)[PATCHED] = true;
  (L as Loose)[PATCHED] = true;
  dispatcher.X = X;
  dispatcher.L = L;
}

/**
 * The React that Next's server-components renderer uses. Inside a server
 * component a bare `react` import already is that copy; from
 * src/instrumentation.ts it is not, hence the explicit path first.
 */
function serverComponentsReact(): Loose {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('next/dist/server/route-modules/app-page/vendored/rsc/react');
  } catch {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react');
  }
}

/** A `<head>` element without children, as in Next's error shell. */
function isEmptyHead(element: Loose): boolean {
  return (
    element != null &&
    typeof element === 'object' &&
    element.type === 'head' &&
    (element.props == null || element.props.children == null)
  );
}

/** Per-layout / per-page chunk <script> elements in the RSC tree. */
function patchServerCreateElement(): void {
  const react: Loose = serverComponentsReact();
  const createElement = react?.createElement;
  if (typeof createElement !== 'function' || createElement[PATCHED]) return;

  // Next hands out a read-only namespace whose getters read from the real React
  // exports object (its `default`). Patch whichever of the two is writable.
  const owner = [react, react.default].find((candidate) => {
    const descriptor = candidate && Object.getOwnPropertyDescriptor(candidate, 'createElement');
    return !!descriptor && descriptor.writable === true && descriptor.value === createElement;
  });
  if (!owner) return;

  const patched = function (this: unknown, type: unknown, props: Loose, ...children: unknown[]) {
    if (
      type === 'script' &&
      props != null &&
      props.async === true &&
      !props.integrity &&
      isChunkUrl(props.src)
    ) {
      return createElement.call(this, type, { ...props, src: viaLoader(props.src) }, ...children);
    }
    // Next's error shell: <html id="__next_error__"><head/><body/>, built without
    // any of our layouts. Its root chunks still go through the loader (patch 1), so
    // it needs the safety net as well: put the inline script into its empty <head>.
    if (type === 'html' && props != null && props.id === '__next_error__' && isEmptyHead(children[0])) {
      const fallback = createElement.call(this, 'script', {
        id: FALLBACK_SCRIPT_ID,
        dangerouslySetInnerHTML: { __html: DEFER_CHUNKS_FALLBACK },
      });
      const head = createElement.call(this, 'head', null, fallback);
      return createElement.call(this, type, props, head, ...children.slice(1));
    }
    return createElement.call(this, type, props, ...children);
  };
  (patched as Loose)[PATCHED] = true;
  owner.createElement = patched;
  // Next must actually see the wrapper; otherwise leave React untouched.
  if (react.createElement !== patched) owner.createElement = createElement;
}

const ENABLED =
  typeof window === 'undefined' &&
  process.env.NODE_ENV === 'production' &&
  process.env.DEFER_CHUNKS !== '0';

/** Idempotent and cheap; safe to call on every render. */
export function installDeferChunks(): void {
  if (!ENABLED) return;
  try {
    patchServerDispatcher();
  } catch {
    // Internals moved: keep the stock <script> tags.
  }
  try {
    patchServerCreateElement();
  } catch {
    // Same.
  }
}
