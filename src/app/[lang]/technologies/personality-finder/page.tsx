import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PersonalityFinderPageClient from "./personality-finder-page-client";

interface PersonalityFinderPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function PersonalityFinderPage(props: PersonalityFinderPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <PersonalityFinderPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
