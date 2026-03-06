import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import type { Locale } from "@/i18n-config";
import NailPolishPageClient from "./nail-polish-page-client";

interface NailPolishProps {
  params: Promise<{ lang: Locale }>;
}

export default async function NailPolishPage(props: NailPolishProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  return <NailPolishPageClient dict={dict} locale={routeLocale} />;
}
