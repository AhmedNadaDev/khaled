import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BuildMultimediaPageClient from "./build-multimedia-page-client";

interface BuildMultimediaPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BuildMultimediaPage(props: BuildMultimediaPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <BuildMultimediaPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
