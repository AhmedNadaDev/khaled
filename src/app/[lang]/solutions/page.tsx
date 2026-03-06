import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SolutionsPageClient from "./solutions-page-client";

interface SolutionsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SolutionsPage(props: SolutionsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <SolutionsPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
