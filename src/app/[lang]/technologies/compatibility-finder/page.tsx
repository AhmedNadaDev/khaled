import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import CompatibilityFinderPageClient from "./compatibility-finder-page-client";

interface CompatibilityFinderPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function CompatibilityFinderPage(props: CompatibilityFinderPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <CompatibilityFinderPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
