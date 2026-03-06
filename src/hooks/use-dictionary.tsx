"use client";

import type { Locale } from "@/i18n-config";
import { useEffect, useState } from "react";

type Dictionary = Awaited<ReturnType<typeof import("@/dictionaries/dictionaries").getDictionary>>;

export function useDictionary(locale: Locale) {
  const [dict, setDict] = useState<Dictionary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDictionary = async () => {
      try {
        const { getDictionary } = await import("@/dictionaries/dictionaries");
        const dictionary = await getDictionary(locale);
        setDict(dictionary);
      } catch (error) {
        console.error("Failed to load dictionary:", error);
        // Fallback to English if loading fails
        const { getDictionary } = await import("@/dictionaries/dictionaries");
        const dictionary = await getDictionary("en");
        setDict(dictionary);
      } finally {
        setLoading(false);
      }
    };

    loadDictionary();
  }, [locale]);

  return dict;
}

