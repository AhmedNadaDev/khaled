import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FoundationPageClient from "./foundation-page-client";

interface FoundationPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FoundationPage(props: FoundationPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <FoundationPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
