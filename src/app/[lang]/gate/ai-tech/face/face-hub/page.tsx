import FaceHubClient from "./page-client";
import type { Locale } from "@/i18n-config";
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

  return <FaceHubClient dict={dict} routeLocale={routeLocale} isRTL={isRTL} />;
}
