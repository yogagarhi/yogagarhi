/**
 * Per-locale text layer for leftover hardcoded English ("#id-text"; started
 * for /id, now used by every locale).
 *
 * Some visible text is still hardcoded English (components, data files,
 * metadata, JSON-LD). Wrap such a string with `tx(group, "English text")`:
 *  - for "en" it returns the English text unchanged;
 *  - for any other locale it returns `idAudit.<group>.<key>` from
 *    src/messages/<locale>.json, and falls back to the English text when that
 *    entry is missing, so a locale without translations renders as before.
 * The key is derived from the English text, so call sites only carry the text.
 * `tx.has(group, text)` says whether the locale has its own (translated) entry.
 */
export type IdTextVars = Record<string, string | number>;
export type IdTextTable = Record<string, Record<string, string>>;
export type Tx = ((group: string, text: string, vars?: IdTextVars) => string) & {
  /** True when the locale has its own entry for this text. */
  has: (group: string, text: string) => boolean;
};

/** Key under which pages pass the locale table through NextIntlClientProvider. */
export const ID_TEXT_KEY = "__idText";

const norm = (text: string) => text.replace(/\s+/g, " ").trim();

function hash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(36).slice(0, 5);
}

/** Stable key for an English text: up to 5 words in camelCase + a short hash. */
export function idTextKey(text: string): string {
  const n = norm(text);
  const words = (n.toLowerCase().match(/[a-z0-9]+/g) || []).slice(0, 5);
  const base = words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("") || "k";
  return `${base}_${hash(n)}`;
}

function fill(text: string, vars?: IdTextVars): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

declare global {
  // Set only by the audit crawler to list texts that have no id entry yet.
  var __ID_TEXT_COLLECT: Set<string> | undefined;
}

export function makeTx(locale: string, table: IdTextTable | undefined): Tx {
  if (locale === "en") {
    const plain = ((_group: string, text: string, vars?: IdTextVars) => fill(text, vars)) as Tx;
    plain.has = () => false;
    return plain;
  }
  const lookup = (group: string, text: string) =>
    typeof text === "string" && text ? table?.[group]?.[idTextKey(text)] : undefined;
  const tx = ((group: string, text: string, vars?: IdTextVars) => {
    if (typeof text !== "string" || !text) return text;
    const hit = lookup(group, text);
    if (hit === undefined) {
      const sink = globalThis.__ID_TEXT_COLLECT;
      if (sink) sink.add(JSON.stringify([group, text]));
      else if (typeof process !== "undefined" && process.env?.ID_TEXT_COLLECT) console.log("[id-text-miss] " + JSON.stringify([group, text]));
    }
    return fill(hit ?? text, vars);
  }) as Tx;
  // An entry still equal to the English text is an untranslated placeholder, not the locale's own text.
  tx.has = (group, text) => {
    const hit = lookup(group, text);
    return hit !== undefined && norm(hit) !== norm(text);
  };
  return tx;
}
