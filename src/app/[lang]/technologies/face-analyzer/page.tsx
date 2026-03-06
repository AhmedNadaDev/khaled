import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceAnalyzerPageClient from "./face-analyzer-page-client";

interface FaceAnalyzerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceAnalyzerPage(props: FaceAnalyzerPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FaceAnalyzerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
