import HairDyePageClient from "./hair-dye-page-client";
import type { Locale } from "@/i18n-config";
import { getDictionary } from "@/dictionaries/dictionaries";

interface EyeColorShadeProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EyeColorPage(props: EyeColorShadeProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  return <HairDyePageClient dict={dict} locale={routeLocale} />;
}
