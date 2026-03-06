import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HighlighterPageClient from "./highlighter-page-client";

interface HighlighterPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HighlighterPage(props: HighlighterPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <HighlighterPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
