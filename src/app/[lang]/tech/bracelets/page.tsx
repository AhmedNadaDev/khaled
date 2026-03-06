import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BraceletsPageClient from "./bracelets-page-client";

interface BraceletsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BraceletsPage(props: BraceletsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <BraceletsPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
