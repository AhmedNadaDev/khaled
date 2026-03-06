import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PerfumeAssistantPageClient from "./perfume-assistant-page-client";

interface PerfumeAssistantPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function PerfumeAssistantPage(props: PerfumeAssistantPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <PerfumeAssistantPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
