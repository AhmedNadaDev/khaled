import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HatsPageClient from "./hats-page-client";

interface HatsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HatsPage(props: HatsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <HatsPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
