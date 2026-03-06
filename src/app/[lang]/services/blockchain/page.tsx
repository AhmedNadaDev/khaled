import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import BlockchainPageClient from "./blockchain-page-client";
import type { Locale } from "@/i18n-config";

interface AuthPageProps {
  // ⬅️ params sekarang Promise
  params: Promise<{ lang: Locale }>;
}

export default async function BlockchainPage(props: AuthPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal(); // mis. dari Accept-Language atau logic lain
  // console.log("negotiatedLocale:", dict);
  return (
    <BlockchainPageClient
      dict={dict}
      locale={routeLocale} // atau routeLocale, sesuai kebutuhan UI-mu
    />
  );
}
