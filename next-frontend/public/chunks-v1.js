/*! Deferred chunk loader v1. Tags look like <script src="/chunks-v1.js#<chunk url>" async>.
    See src/lib/defer-chunks.ts. Browsers cache this file for a year: once it has
    been deployed, never edit it. Copy it to chunks-v2.js instead, change the copy,
    point LOADER_PATH at it and KEEP this file (pages cached earlier still ask for
    it). scripts/check-defer-chunks.cjs enforces this at build time. */
(function (w, d) {
  var cs = d.currentScript;
  var src = cs && cs.getAttribute("src");
  var hash = src ? src.indexOf("#") : -1;
  if (hash < 0) return;
  var url = src.slice(hash + 1);
  if (!url) return;

  // Shared by every execution of this file on the page.
  // s: 0 = nothing set up, 1 = waiting for the first paint, 2 = released.
  var q = w.__dc || (w.__dc = { u: [], s: 0 });

  function add(u) {
    // Next's own runtime may already have requested this chunk: never load it twice.
    var all = d.scripts, i = all.length;
    while (i--) if (all[i].getAttribute("src") === u) return;
    var s = d.createElement("script");
    s.src = u;
    s.async = true;
    if (cs.nonce) s.nonce = cs.nonce;
    if (cs.crossOrigin) s.crossOrigin = cs.crossOrigin;
    (d.head || d.documentElement).appendChild(s);
  }

  if (q.s === 2) return add(url);
  q.u.push(url);
  if (q.s) return;
  q.s = 1;

  var timer = 0, po = null, prefix = src.slice(0, hash + 1);
  function go() {
    if (q.s === 2) return;
    q.s = 2;
    clearTimeout(timer);
    if (po) try { po.disconnect(); } catch (e) {}
    var list = q.u.splice(0), all = d.scripts, i, s;
    // Plus every tag of this file that is in the document but has not run: it may
    // still be on its way, or its request may have failed. One execution of this
    // file is enough for the whole page (add() skips what is already there).
    for (i = 0; i < all.length; i++) {
      s = all[i].getAttribute("src");
      if (s && s.indexOf(prefix) === 0 && s.length > prefix.length) list.push(s.slice(prefix.length));
    }
    for (i = 0; i < list.length; i++) add(list[i]);
  }

  // While the scripts download, lay out the below-the-fold sections
  // (content-visibility:auto) a few milliseconds at a time. Otherwise the first
  // thing that needs the whole page laid out (find-in-page, an anchor jump,
  // Chrome's own page-content extraction about a second after load) does it in a
  // single long task. Reading a box inside a skipped section lays that section
  // out without rendering it; nothing on screen changes.
  function warm() {
    var cv, n = 0;
    try { cv = d.querySelectorAll('[style*="content-visibility"]'); } catch (e) { return; }
    function step() {
      try {
        var t = performance.now();
        while (n < cv.length && performance.now() - t < 6) {
          var c = cv[n++].firstElementChild;
          if (c) c.getBoundingClientRect();
        }
      } catch (e) { return; }
      if (n < cv.length) setTimeout(step, 0);
    }
    setTimeout(step, 0);
  }

  // Released because the page has been painted (not because the visitor is
  // already interacting, when the main thread should be left to the scripts).
  function painted() {
    if (q.s === 2) return;
    go();
    warm();
  }
  function soon(ms) {
    if (q.s === 2) return;
    clearTimeout(timer);
    timer = setTimeout(painted, ms);
  }

  // Load now, as early as a stock page would, wherever waiting buys nothing:
  //  - nothing gets painted in a background tab or a prerender;
  //  - Next's error shell has no HTML at all (it is rendered entirely by the
  //    scripts, e.g. the not-found page of a locale a course does not exist in);
  //  - the thank-you page shows its content, and reports the lead to analytics,
  //    only once the scripts have run;
  //  - crawlers should receive the scripts exactly as early as before.
  if (d.visibilityState === "hidden" || d.documentElement.id === "__next_error__" || /\/thank-you\/?$/.test(location.pathname) || /bot|crawl|spider|inspectiontool|googleother|mediapartners|pagerenderer|bingpreview|microsoftpreview|yandex|baidu|slurp|yeti/i.test(navigator.userAgent)) return go();

  // The visitor is already using the page: they need the JS now.
  var ev = ["pointerdown", "keydown", "touchstart", "mousemove", "wheel", "scroll", "click"];
  for (var i = 0; i < ev.length; i++) w.addEventListener(ev[i], go, { capture: true, passive: true, once: true });

  // Is an eager (above-the-fold) image on screen that is clearly larger than the
  // paint just reported? Then it has not been painted yet and will most likely be
  // the real largest paint. Lazy images are skipped on purpose: measuring one
  // inside a content-visibility:auto section would force that section's layout.
  function biggerImagePending(entry) {
    try {
      var imgs = d.images, vw = w.innerWidth, vh = w.innerHeight, min = (entry.size || 0) * 1.1;
      for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        if (im === entry.element || im.loading === "lazy") continue;
        var r = im.getBoundingClientRect();
        var x = Math.min(r.right, vw) - Math.max(r.left, 0);
        var y = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        if (x > 0 && y > 0 && x * y > min) return true;
      }
    } catch (e) {}
    return false;
  }

  var watching = false, first = 0;
  try {
    var types = (w.PerformanceObserver && PerformanceObserver.supportedEntryTypes) || [];
    if (types.indexOf("largest-contentful-paint") > -1) {
      po = new PerformanceObserver(function (l) {
        var e = l.getEntries(), last = e[e.length - 1];
        if (!last) return;
        var now = performance.now();
        if (!first) first = now;
        // An image candidate is normally the final one; after a text candidate a
        // CSS background may still arrive, so wait a little longer.
        var wait = last.url ? 60 : 300;
        var left = 1200 - (now - first);
        if (left > wait && biggerImagePending(last)) wait = left;
        soon(wait);
      });
      po.observe({ type: "largest-contentful-paint", buffered: true });
      watching = true;
    } else if (types.indexOf("paint") > -1) {
      po = new PerformanceObserver(function () { soon(300); });
      po.observe({ type: "paint", buffered: true });
      watching = true;
    }
  } catch (e) {}
  // Once the page has loaded: without an observer the first paint is assumed to
  // have happened; with one, a page that still has reported no paint at all has
  // nothing on screen worth waiting for.
  function loaded() {
    if (!watching) soon(300);
    else if (!first && !timer) soon(1500);
  }
  if (d.readyState === "complete") loaded();
  else w.addEventListener("load", loaded);

  // Whatever happens, never hold the scripts back for long.
  setTimeout(go, 5000);
})(window, document);
