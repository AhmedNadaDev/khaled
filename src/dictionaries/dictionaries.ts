import { arSA, enUS } from "date-fns/locale";
import { cache } from "react";
import type { Locale } from "../i18n-config";

const dictionaries = {
  en: () => import("@/dictionaries/en.json").then((module) => module.default),
  ar: () => import("@/dictionaries/ar.json").then((module) => module.default),
};

export const getLocale = cache(async (locale?: Locale) => {
  let currentLocale: Locale = "en";

  if (!locale) {
    try {
      const { headers } = await import("next/headers");
      const headersList = await headers();
      const acceptLang = headersList.get("accept-language") ?? "";
      const primary = acceptLang.split(",")[0]?.split(";")[0]?.trim();

      if (primary && (["en", "ar"] as Locale[]).includes(primary as Locale)) {
        currentLocale = primary as Locale;
      }
    } catch {
      // Not running in Next server environment or unable to access headers - default to 'en'
    }
  } else {
    currentLocale = locale;
  }

  return currentLocale;
});
export const getDateLocale = cache(async (defaultLocale?: Locale) => {
  const locale = await getLocal(defaultLocale);
  return locale === "en" ? enUS : arSA;
});

export const getLocal = cache(async (locale?: Locale) => {
  return getLocale(locale);
});

export const getDateLocal = cache(async (defaultLocale?: Locale) => {
  return getDateLocale(defaultLocale);
});

export const getDictionary = cache(async (defaultLocale?: Locale) => {
  const locale = await getLocal(defaultLocale);
  return dictionaries?.[locale]?.() ?? dictionaries.en();
});
