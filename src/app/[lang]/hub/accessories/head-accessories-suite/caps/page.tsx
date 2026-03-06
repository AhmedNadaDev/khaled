import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import CapsPageClient from "./caps-page-client";

import type { Locale } from "@/i18n-config";

interface capspageProps {
  params: Promise<{ lang: Locale }>;
}
export default async function capspage(props: capspageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  return <CapsPageClient dict={dict} locale={routeLocale} />;
}
