import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import type { Locale } from "@/i18n-config";
import SunglassesPageClient from "./sunglasses-page-client";

interface SunglassesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SunglassesPage(props: SunglassesPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return <SunglassesPageClient dict={dict} locale={routeLocale} />;
}
