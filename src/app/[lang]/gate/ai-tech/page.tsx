import AITechPageClient from "./ai-tech-page-client";
import type { Locale } from "@/i18n-config";
import { getDictionary } from "@/dictionaries/dictionaries";

interface AITechPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AITechPage(props: AITechPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  return <AITechPageClient dict={dict} locale={routeLocale} />;
}
