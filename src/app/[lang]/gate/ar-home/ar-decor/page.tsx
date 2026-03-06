import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ArDecorPageClient from "./ar-decor-page-client";

interface ArDecorPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ArDecorPage(props: ArDecorPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <ArDecorPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
