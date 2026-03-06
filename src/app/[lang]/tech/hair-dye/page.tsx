import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HairDyePageClient from "./hair-dye-page-client";

interface HairDyePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HairDyePage(props: HairDyePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <HairDyePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
