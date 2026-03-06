import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import LipContourPageClient from "./lip-contour-page-client";

interface LipContourPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function LipContourPage(props: LipContourPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <LipContourPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
