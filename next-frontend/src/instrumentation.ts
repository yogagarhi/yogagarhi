/**
 * Loaded by Next once per server process (`next start`, a Vercel function) before
 * that process renders anything. `next build` does not load it; there the root
 * layout installs the same patch (src/app/layout.tsx).
 *
 * It installs the deferred chunk loading described in src/lib/defer-chunks.ts.
 *
 * The call has to sit at module level, not only inside `register()`: the request
 * that makes Next load this file does not wait for `register()` to finish, but it
 * does load the file itself before it copies React's `createElement`.
 */
function install(): void {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    (require('./lib/defer-chunks') as typeof import('./lib/defer-chunks')).installDeferChunks();
  } catch {
    // An error thrown while this file loads would fail every request. Without the
    // patch the pages simply ship Next's stock <script> tags.
  }
}

install();

export function register(): void {
  install();
}
