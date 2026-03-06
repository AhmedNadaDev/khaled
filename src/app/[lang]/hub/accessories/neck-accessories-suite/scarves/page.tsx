import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ScarvesPageClient from "./scarves-page-client";

interface ScarvesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ScarvesPage(props: ScarvesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <ScarvesPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
