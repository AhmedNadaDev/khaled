import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import DevelopersBrandPageClient from "./developers-brand-page-client";
import type { Locale } from "@/i18n-config";

interface DevelopersBrandPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function DevelopersBrandPage(
  props: DevelopersBrandPageProps,
) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return <DevelopersBrandPageClient dict={dict} locale={routeLocale} />;
}
