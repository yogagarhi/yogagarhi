import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const clientYear = () => new Date().getFullYear();

/**
 * The current year, for copyright lines in client components.
 *
 * `serverYear` is the year the server wrote into the HTML; pass it down from the
 * server page. The first render in the browser returns that same value, so it
 * matches the HTML, and React then switches to the visitor's own clock if the two
 * differ.
 *
 * Writing `new Date().getFullYear()` straight into the JSX looks simpler, but the
 * pages are built once per deploy: from 1 January until the next deploy the
 * browser would compute a different year than the one in the HTML, and React
 * throws away the whole server-rendered page when that happens (error #418).
 */
export function useCurrentYear(serverYear?: number): number {
  return useSyncExternalStore(subscribe, clientYear, () => serverYear ?? clientYear());
}
