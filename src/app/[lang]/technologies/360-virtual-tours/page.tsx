import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ThreeSixtyVirtualToursClient from "./360-virtual-tours-client";
 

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
    <ThreeSixtyVirtualToursClient
      dict={dict}
      locale={routeLocale}
    />
  );
}