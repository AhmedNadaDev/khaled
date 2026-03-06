import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AccessoriesVtoPageClient from "./accessories-vto-page-client";

interface AccessoriesVtoPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AccessoriesVtoPage(props: AccessoriesVtoPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <AccessoriesVtoPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
