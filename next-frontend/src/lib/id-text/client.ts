/**
 * Client side of "#id-text" (see ./shared.ts). Reads the id table the page put
 * into NextIntlClientProvider under ID_TEXT_KEY, so the bundle carries no text.
 */
import { useLocale, useMessages } from "next-intl";
import { makeTx, ID_TEXT_KEY, type IdTextTable, type Tx } from "./shared";

export { ID_TEXT_KEY, idTextKey, type Tx } from "./shared";

export function useIdText(): Tx {
  const locale = useLocale();
  const table = (useMessages() as Record<string, unknown>)[ID_TEXT_KEY] as IdTextTable | undefined;
  return makeTx(locale, table);
}

// Server-only helpers: same signatures as ./server.ts so shared imports type-check,
// but they must never run in the browser.
export const idText: (locale: string) => Tx = () => {
  throw new Error("idText(locale) is server-only; use useIdText() in client components.");
};

export const pickIdText: (locale: string, groups?: string[]) => IdTextTable | undefined = () => {
  throw new Error("pickIdText is server-only.");
};

export const withIdText: <T extends object>(messages: T, locale: string, groups?: string[]) => T = () => {
  throw new Error("withIdText is server-only.");
};
