import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FindLookAccessoriesPageClient from "./find-look-accessories-page-client";

interface FindLookAccessoriesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FindLookAccessoriesPage(props: FindLookAccessoriesPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FindLookAccessoriesPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
