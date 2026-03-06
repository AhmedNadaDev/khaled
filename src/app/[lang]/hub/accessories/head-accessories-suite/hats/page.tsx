import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import HatsPageClient from "./hats-page-client";
import type { Locale } from "@/i18n-config";

interface HatsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HatsPage(props: HatsPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return <HatsPageClient dict={dict} locale={routeLocale} />;
}
