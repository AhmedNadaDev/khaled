import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SkinCareAnalysisPageClient from "./skin-care-analysis-page-client";

interface SkinCareAnalysisPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SkinCareAnalysisPage(props: SkinCareAnalysisPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <SkinCareAnalysisPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
