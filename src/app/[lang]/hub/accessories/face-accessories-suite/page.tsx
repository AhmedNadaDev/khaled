import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceAccessoriesSuitePageClient from "./face-accessories-suite-page-client";

interface FaceAccessoriesSuitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceAccessoriesSuitePage(props: FaceAccessoriesSuitePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <FaceAccessoriesSuitePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
