import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import HairPageClient from "./hair-page-client";
import type { Locale } from "@/i18n-config";

interface HairPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HairPage(props: HairPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return <HairPageClient dict={dict} locale={routeLocale} />;
}
