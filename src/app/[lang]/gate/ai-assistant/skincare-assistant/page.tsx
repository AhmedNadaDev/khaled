import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SkincareAssistantPageClient from "./skincare-assistant-page-client";

interface SkincareAssistantPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SkincareAssistantPage(props: SkincareAssistantPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <SkincareAssistantPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
