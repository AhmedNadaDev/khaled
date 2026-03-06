import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BronzerPageClient from "./bronzer-page-client";

interface BronzerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BronzerPage(props: BronzerPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <BronzerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
