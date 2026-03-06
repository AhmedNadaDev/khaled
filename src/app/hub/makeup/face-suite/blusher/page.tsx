import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BlusherPageClient from "./blusher-page-client";

interface BlusherPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BlusherPage(props: BlusherPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <BlusherPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
