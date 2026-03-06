import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import InteriorDecorPageClient from "./interior-decor-page-client";

interface InteriorDecorPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function InteriorDecorPage(props: InteriorDecorPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <InteriorDecorPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
