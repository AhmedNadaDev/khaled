import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HeadAccessoriesSuitePageClient from "./head-accessories-suite-page-client";

interface HeadAccessoriesSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HeadAccessoriesSuitePage(props: HeadAccessoriesSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <HeadAccessoriesSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
