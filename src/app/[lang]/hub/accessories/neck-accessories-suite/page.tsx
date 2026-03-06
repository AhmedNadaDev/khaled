import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import NeckAccessoriesSuitePageClient from "./neck-accessories-suite-page-client";

interface NeckAccessoriesSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function NeckAccessoriesSuitePage(props: NeckAccessoriesSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <NeckAccessoriesSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}