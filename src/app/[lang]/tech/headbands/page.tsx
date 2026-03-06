import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import HeadbandsPageClient from "./headbands-page-client";

interface HeadbandsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function HeadbandsPage(props: HeadbandsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();
  
  return (
    <HeadbandsPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
