import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import MakeupAssistantPageClient from "./makeup-assistant-page-client";

interface MakeupAssistantPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function MakeupAssistantPage(props: MakeupAssistantPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <MakeupAssistantPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
