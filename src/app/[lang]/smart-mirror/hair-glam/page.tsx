import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import type { Locale } from "@/i18n-config";
import SmartMirrorHairGlamClient from "./page-client";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SmartMirrorHairGlamPage(props: PageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return <SmartMirrorHairGlamClient dict={dict} locale={routeLocale} />;
}
