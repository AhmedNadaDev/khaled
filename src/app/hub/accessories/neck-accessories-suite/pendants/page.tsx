import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PendantsPageClient from "./pendants-page-client";

interface PendantsPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function PendantsPage(props: PendantsPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <PendantsPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
