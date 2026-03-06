import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import BanglesPageClient from "./bangles-page-client";
import type { Locale } from "@/i18n-config";

interface BanglesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BanglesPage(props: BanglesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return <BanglesPageClient dict={dict} locale={routeLocale} />;
}
