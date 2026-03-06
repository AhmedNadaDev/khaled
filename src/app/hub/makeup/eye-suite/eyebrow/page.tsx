import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import EyebrowPageClient from "./eyebrow-page-client";

interface EyebrowPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EyebrowPage(props: EyebrowPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <EyebrowPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
