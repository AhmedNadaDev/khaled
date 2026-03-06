import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import EyeColorPageClient from "./eye-color-page-client";
import type { Locale } from "@/i18n-config";

interface EyeColorShadeProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EyeColorPage(props: EyeColorShadeProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  return <EyeColorPageClient dict={dict} locale={routeLocale} />;
}
