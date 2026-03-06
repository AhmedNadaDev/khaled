import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import type { Locale } from "@/i18n-config";
import WatchesPageClient from "./watches-page-client";

interface WatchesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function WatchesPage(props: WatchesPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return <WatchesPageClient dict={dict} locale={routeLocale} />;
}
