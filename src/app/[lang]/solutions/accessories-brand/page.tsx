import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AccessoriesBrandPageClient from "./accessories-brand-page-client";

interface AccessoriesBrandPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AccessoriesBrandPage(props: AccessoriesBrandPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <AccessoriesBrandPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
