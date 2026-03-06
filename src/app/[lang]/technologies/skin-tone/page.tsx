import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SkinTonePageClient from "./skin-tone-page-client";

interface SkinTonePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SkinTonePage(props: SkinTonePageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <SkinTonePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}