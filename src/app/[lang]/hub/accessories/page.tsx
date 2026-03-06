import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AccessoriesPageClient from "./accessories-page-client";

interface AccessoriesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AccessoriesPage(props: AccessoriesPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <AccessoriesPageClient
      dict={dict}
      locale={routeLocale} // atau routeLocale, sesuai kebutuhan UI-mu
    />
  );
}