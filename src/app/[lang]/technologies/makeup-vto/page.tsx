import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import MakeupVTOPageClient from "./makeup-vto-page-client";

interface MakeupVTOPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function MakeupVTOPage(props: MakeupVTOPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <MakeupVTOPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
