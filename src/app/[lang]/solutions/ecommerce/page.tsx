import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import EcommercePageClient from "./ecommerce-page-client";

interface EcommercePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function EcommercePage(props: EcommercePageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <EcommercePageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
