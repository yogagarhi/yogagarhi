/**
 * Server (RSC) side of "#id-text" (see ./shared.ts). Reads the table straight
 * from id.json; nothing is sent to the browser from here.
 */
import { useLocale } from "next-intl";
import idMessages from "@/messages/id.json";
import { makeTx, ID_TEXT_KEY, type IdTextTable, type Tx } from "./shared";

export { ID_TEXT_KEY, idTextKey, type Tx } from "./shared";

const TABLE = ((idMessages as Record<string, unknown>).idAudit || {}) as IdTextTable;

/** For async server components, metadata and JSON-LD: pass the page locale. */
export function idText(locale: string): Tx {
  return makeTx(locale, TABLE);
}

/** For synchronous server components (same call as in client components). */
export function useIdText(): Tx {
  return makeTx(useLocale(), TABLE);
}

/**
 * The slice to add to a page's NextIntlClientProvider messages so client
 * components can read it: `[ID_TEXT_KEY]: pickIdText(locale)`. Undefined for
 * every locale except "id", so other locales' payload does not change.
 */
export function pickIdText(locale: string, groups?: string[]): IdTextTable | undefined {
  if (locale !== "id") return undefined;
  if (!groups) return TABLE;
  return Object.fromEntries(groups.filter((g) => TABLE[g]).map((g) => [g, TABLE[g]]));
}

/**
 * Groups read by client components. "meta", "jsonld" and "retreat" are only
 * used on the server, so they are not sent to the browser.
 */
const CLIENT_GROUPS = ["course", "forms", "home", "layout", "pages", "prefill", "reviews"];

/**
 * Returns `messages` unchanged for every locale except "id"; for "id" adds the
 * id table under ID_TEXT_KEY. Use it on each NextIntlClientProvider:
 * `messages={withIdText(pageMessages, locale)}`.
 */
export function withIdText<T extends object>(messages: T, locale: string, groups: string[] = CLIENT_GROUPS): T {
  if (locale !== "id") return messages;
  return { ...messages, [ID_TEXT_KEY]: pickIdText(locale, groups) };
}
