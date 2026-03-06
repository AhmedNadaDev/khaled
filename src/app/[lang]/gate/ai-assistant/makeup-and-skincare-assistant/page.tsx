import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import MakeupAndSkincareAssistantPageClient from "./makeup-and-skincare-assistant-page-client";

interface MakeupAndSkincareAssistantPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function MakeupAndSkincareAssistantPage(props: MakeupAndSkincareAssistantPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <MakeupAndSkincareAssistantPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
