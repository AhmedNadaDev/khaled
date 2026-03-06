import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FacialExpressionAnalyzerPageClient from "./facial-expression-analyzer-page-client";

interface FacialExpressionAnalyzerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FacialExpressionAnalyzerPage(props: FacialExpressionAnalyzerPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FacialExpressionAnalyzerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
