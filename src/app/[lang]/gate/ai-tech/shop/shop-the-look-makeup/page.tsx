import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ShopTheLookMakeupPageClient from "./shop-the-look-makeup-page-client";

interface ShopTheLookMakeupPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ShopTheLookMakeupPage(props: ShopTheLookMakeupPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <ShopTheLookMakeupPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
