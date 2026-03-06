import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import LensesPageClient from "./lenses-page-client";

interface LensesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function LensesPage(props: LensesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <LensesPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
