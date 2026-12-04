import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
import enMessages from '../messages/en.json';

function mergeDefaults(target: any, fallback: any): any {
  if (Array.isArray(target)) return target;
  if (target && typeof target === 'object' && fallback && typeof fallback === 'object') {
    const out: Record<string, any> = { ...fallback };
    for (const k of Object.keys(target)) {
      if (target[k] !== undefined) {
        out[k] = (typeof target[k] === 'object' && !Array.isArray(target[k]) && typeof fallback[k] === 'object' && !Array.isArray(fallback[k]))
          ? mergeDefaults(target[k], fallback[k])
          : target[k];
      }
    }
    return out;
  }
  return target !== undefined ? target : fallback;
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  let messages: any;
  try {
    const rawLocaleMessages = (await import(`../messages/${locale}.json`)).default;
    messages = locale === 'en' ? rawLocaleMessages : mergeDefaults(rawLocaleMessages, enMessages);
  } catch (err) {
    messages = enMessages;
  }

  return {
    locale,
    messages,
  };
});
