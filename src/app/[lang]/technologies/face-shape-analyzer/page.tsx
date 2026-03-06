import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceShapeAnalyzerPageClient from "./face-shape-analyzer-page-client";

interface FaceShapeAnalyzerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceShapeAnalyzerPage(props: FaceShapeAnalyzerPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FaceShapeAnalyzerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
