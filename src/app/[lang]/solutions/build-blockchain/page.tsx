import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BuildBlockchainPageClient from "./build-blockchain-page-client";

interface BuildBlockchainPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BuildBlockchainPage(props: BuildBlockchainPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <BuildBlockchainPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
