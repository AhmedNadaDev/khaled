import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ContourPageClient from "./contour-page-client";

interface ContourPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ContourPage(props: ContourPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <ContourPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
