import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import type { Locale } from "@/i18n-config";
import MakeupAccessoriesMixMatchPageClient from "./page-client";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function MakeupAccessoriesMixMatchPage(props: PageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <MakeupAccessoriesMixMatchPageClient dict={dict} locale={routeLocale} />
  );
}
