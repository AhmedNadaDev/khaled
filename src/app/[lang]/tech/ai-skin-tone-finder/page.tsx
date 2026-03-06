import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AiSkinToneFinderPageClient from "./ai-skin-tone-finder-page-client";

interface AiSkinToneFinderPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AiSkinToneFinderPage(props: AiSkinToneFinderPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <AiSkinToneFinderPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
