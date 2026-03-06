import { getDictionary, getLocal } from "@/dictionaries/dictionaries";

import DemoStorePageClient from "./demo-store-page-client";
import type { Locale } from "@/i18n-config";

interface DemoStorePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function DemoStorePage(props: DemoStorePageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return <DemoStorePageClient dict={dict} locale={routeLocale} />;
}
