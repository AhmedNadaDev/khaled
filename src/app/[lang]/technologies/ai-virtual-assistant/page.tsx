import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AIVirtualAssistantPageClient from "./ai-virtual-assistant-page-client";

interface AIVirtualAssistantPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AIVirtualAssistantPage(props: AIVirtualAssistantPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <AIVirtualAssistantPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
