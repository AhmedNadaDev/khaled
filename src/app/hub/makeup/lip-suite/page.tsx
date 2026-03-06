import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import LipSuitePageClient from "./lip-suite-page-client";

interface LipSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function LipSuitePage(props: LipSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <LipSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}