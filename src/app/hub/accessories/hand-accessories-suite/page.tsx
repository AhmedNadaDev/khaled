import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HandAccessoriesSuitePageClient from "./hand-accessories-suite-page-client";

interface HandAccessoriesSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HandAccessoriesSuitePage(props: HandAccessoriesSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <HandAccessoriesSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
