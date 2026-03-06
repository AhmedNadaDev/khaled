import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import EarringsPageClient from "./earrings-page-client";

interface EarringsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EarringsPage(props: EarringsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <EarringsPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
