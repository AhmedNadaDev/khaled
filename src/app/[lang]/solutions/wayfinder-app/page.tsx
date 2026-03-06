import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import WayfinderAppPageClient from "./wayfinder-app-page-client";

interface WayfinderAppPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function WayfinderAppPage(props: WayfinderAppPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <WayfinderAppPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
