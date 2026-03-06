import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ShopPageClient from "./shop-page-client";

interface ShopPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ShopPage(props: ShopPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <ShopPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
