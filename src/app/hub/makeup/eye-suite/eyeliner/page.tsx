import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import EyelinerPageClient from "./eyeliner-page-client";

interface EyelinerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EyelinerPage(props: EyelinerPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <EyelinerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
