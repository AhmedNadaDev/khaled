import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import MascaraPageClient from "./mascara-page-client";

interface MascaraPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function MascaraPage(props: MascaraPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <MascaraPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}