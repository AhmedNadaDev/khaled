import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HairColorAnalyzerPageClient from "./hair-color-analyzer-page-client";

interface HairColorAnalyzerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HairColorAnalyzerPage(props: HairColorAnalyzerPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <HairColorAnalyzerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
