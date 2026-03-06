import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import EyeSuitePageClient from "./eye-suite-page-client";

interface EyeSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EyeSuitePage(props: EyeSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <EyeSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}