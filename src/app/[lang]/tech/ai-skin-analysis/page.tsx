import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AiSkinAnalysisPageClient from "./ai-skin-analysis-page-client";

interface AiSkinAnalysisPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AiSkinAnalysisPage(props: AiSkinAnalysisPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <AiSkinAnalysisPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
