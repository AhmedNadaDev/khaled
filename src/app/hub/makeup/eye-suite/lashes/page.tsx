import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import LashesPageClient from "./lashes-page-client";

interface LashesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function LashesPage(props: LashesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <LashesPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}