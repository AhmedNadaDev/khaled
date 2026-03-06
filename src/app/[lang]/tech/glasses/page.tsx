import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import GlassesPageClient from "./glasses-page-client";

interface GlassesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function GlassesPage(props: GlassesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <GlassesPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
