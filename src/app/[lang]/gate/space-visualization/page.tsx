import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SpaceVisualizationPageClient from "./space-visualization-page-client";

interface SpaceVisualizationPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SpaceVisualizationPage(props: SpaceVisualizationPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <SpaceVisualizationPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}