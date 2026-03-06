import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ThreeDViewClient from "./3d-view-client";

interface FaceAnalyzerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function Page(props: FaceAnalyzerPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  return (
    <ThreeDViewClient
      dict={dict}
      locale={routeLocale}
    />
  );
}