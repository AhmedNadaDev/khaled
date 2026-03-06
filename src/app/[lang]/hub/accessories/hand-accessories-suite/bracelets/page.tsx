import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import BraceletesPageClient from "./braceletes-page-client";
import type { Locale } from "@/i18n-config";

interface BraceletesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BraceletesPage(props: BraceletesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return <BraceletesPageClient dict={dict} locale={routeLocale} />;
}
