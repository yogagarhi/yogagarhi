/**
 * Client side of "#locale-records" (see ./server.ts). Reads the tables the page
 * passed through NextIntlClientProvider, so the bundle carries no translations.
 */
import { useMessages } from "next-intl";
import { LOCALE_RECORDS_KEY, type LocaleRecords } from "./types";

export function useLocaleRecords(): LocaleRecords {
  const records = (useMessages() as Record<string, unknown>)[LOCALE_RECORDS_KEY] as
    | LocaleRecords
    | undefined;
  if (!records) {
    throw new Error(
      "useLocaleRecords: the page must add [LOCALE_RECORDS_KEY]: pickLocaleRecords(locale) to its NextIntlClientProvider messages."
    );
  }
  return records;
}
