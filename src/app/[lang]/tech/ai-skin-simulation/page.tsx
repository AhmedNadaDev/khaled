import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AiSkinSimulationPageClient from "./ai-skin-simulation-page-client";

interface AiSkinSimulationPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AiSkinSimulationPage(props: AiSkinSimulationPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <AiSkinSimulationPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
