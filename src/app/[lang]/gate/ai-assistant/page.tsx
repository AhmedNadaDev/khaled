import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AIAssistantClientPage from "./client-page";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AIAssistantPage(props: PageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  return (
    <AIAssistantClientPage dict={dict} locale={routeLocale} />
  );
}
