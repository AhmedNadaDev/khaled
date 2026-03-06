import type { Locale } from "@/i18n-config";
import LuxeLookHubClient from "./page-client";
import { getDictionary } from "@/dictionaries/dictionaries";

interface Props {
  params: Promise<{ lang: Locale }>;
}

export default async function Page(props: Props) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  const isRTL = routeLocale === "ar";

  const dict = await getDictionary(routeLocale);

  return (
    <LuxeLookHubClient dict={dict} routeLocale={routeLocale} isRTL={isRTL} />
  );
}
