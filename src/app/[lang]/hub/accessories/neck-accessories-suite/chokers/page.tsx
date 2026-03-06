import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ChokersPageClient from "./chokers-page-client";

interface ChokersPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ChokersPage(props: ChokersPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <ChokersPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
