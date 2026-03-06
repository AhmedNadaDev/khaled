import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PageClient from "./technologies-page-client";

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
    <PageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}