import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FindTheLookPageClient from "./find-the-look-page-client";

interface FindTheLookPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FindTheLookPage(props: FindTheLookPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FindTheLookPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
