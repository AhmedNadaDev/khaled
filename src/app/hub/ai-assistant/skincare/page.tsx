import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AISkincarePageClient from "./ai-skincare-page-client";

interface AISkincarePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AISkincarePage(props: AISkincarePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <AISkincarePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}