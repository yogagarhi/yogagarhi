/**
 * Server (RSC) side of "#id-text" (see ./shared.ts). Reads each locale's table
 * from `idAudit` in src/messages/<locale>.json; nothing is sent to the browser
 * from here.
 */
import { useLocale } from "next-intl";
import idMessages from "@/messages/id.json";
import deMessages from "@/messages/de.json";
import esMessages from "@/messages/es.json";
import frMessages from "@/messages/fr.json";
import itMessages from "@/messages/it.json";
import nlMessages from "@/messages/nl.json";
import ruMessages from "@/messages/ru.json";
import jaMessages from "@/messages/ja.json";
import koMessages from "@/messages/ko.json";
import zhMessages from "@/messages/zh.json";
import { makeTx, ID_TEXT_KEY, type IdTextTable, type Tx } from "./shared";

export { ID_TEXT_KEY, idTextKey, type Tx } from "./shared";

const tableOf = (messages: unknown): IdTextTable | undefined => {
  const t = (messages as Record<string, unknown>).idAudit as IdTextTable | undefined;
  return t && Object.keys(t).length ? t : undefined;
};

/** Locales that have an `idAudit` table; every other locale renders the English text. */
const TABLES: Record<string, IdTextTable | undefined> = {
  id: tableOf(idMessages),
  de: tableOf(deMessages),
  es: tableOf(esMessages),
  fr: tableOf(frMessages),
  it: tableOf(itMessages),
  nl: tableOf(nlMessages),
  ru: tableOf(ruMessages),
  ja: tableOf(jaMessages),
  ko: tableOf(koMessages),
  zh: tableOf(zhMessages),
};

/** For async server components, metadata and JSON-LD: pass the page locale. */
export function idText(locale: string): Tx {
  return makeTx(locale, TABLES[locale]);
}

/** For synchronous server components (same call as in client components). */
export function useIdText(): Tx {
  const locale = useLocale();
  return makeTx(locale, TABLES[locale]);
}

/**
 * The slice to add to a page's NextIntlClientProvider messages so client
 * components can read it: `[ID_TEXT_KEY]: pickIdText(locale)`. Undefined for
 * locales without a table, so their payload does not change.
 */
export function pickIdText(locale: string, groups?: string[]): IdTextTable | undefined {
  const table = TABLES[locale];
  if (!table) return undefined;
  if (!groups) return table;
  return Object.fromEntries(groups.filter((g) => table[g]).map((g) => [g, table[g]]));
}

/**
 * Groups read by client components. "meta", "jsonld" and "retreat" are only
 * used on the server, so they are not sent to the browser.
 */
const CLIENT_GROUPS = ["course", "forms", "home", "layout", "pages", "prefill", "reviews"];

/**
 * Returns `messages` unchanged for locales without a table; otherwise adds the
 * locale's table under ID_TEXT_KEY. Use it on each NextIntlClientProvider:
 * `messages={withIdText(pageMessages, locale)}`.
 */
export function withIdText<T extends object>(messages: T, locale: string, groups: string[] = CLIENT_GROUPS): T {
  if (!TABLES[locale]) return messages;
  return { ...messages, [ID_TEXT_KEY]: pickIdText(locale, groups) };
}
