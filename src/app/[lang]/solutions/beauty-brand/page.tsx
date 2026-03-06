import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BeautyBrandPageClient from "./beauty-brand-page-client";

interface BeautyBrandPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BeautyBrandPage(props: BeautyBrandPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <BeautyBrandPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
