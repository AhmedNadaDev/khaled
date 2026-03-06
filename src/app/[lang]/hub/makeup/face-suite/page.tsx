import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceSuitePageClient from "./face-suite-page-client";

interface FaceSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceSuitePage(props: FaceSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <FaceSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}