import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AgeEstimatorPageClient from "./age-estimator-page-client";

interface AgeEstimatorPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AgeEstimatorPage(props: AgeEstimatorPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <AgeEstimatorPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
