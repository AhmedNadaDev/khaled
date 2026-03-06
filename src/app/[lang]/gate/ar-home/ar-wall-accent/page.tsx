import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ArWallAccentPageClient from "./ar-wall-accent-page-client";

interface ArWallAccentPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ArWallAccentPage(props: ArWallAccentPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <ArWallAccentPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
