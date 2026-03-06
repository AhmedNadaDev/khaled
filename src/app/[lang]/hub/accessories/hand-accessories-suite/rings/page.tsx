import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import type { Locale } from "@/i18n-config";
import RingsPageClient from "./rings-page-client";

interface RingsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function RingsPage(props: RingsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return <RingsPageClient dict={dict} locale={routeLocale} />;
}
