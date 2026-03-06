import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import HeadbandsPageClient from "./headbands-page-client";
import type { Locale } from "@/i18n-config";

interface HeadbandsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function LipShadePage(props: HeadbandsPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return <HeadbandsPageClient dict={dict} locale={routeLocale} />;
}
