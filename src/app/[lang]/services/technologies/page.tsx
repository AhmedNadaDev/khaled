import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import TechnologiesPageClient from "./client";

interface AuthPageProps {
  // ⬅️ params sekarang Promise
  params: Promise<{ lang: Locale }>;
}

export default async function TechnologiesPage(props: AuthPageProps) {

  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);


  const negotiatedLocale = await getLocal(); // mis. dari Accept-Language atau logic lain
  // console.log("negotiatedLocale:", dict);
  return (
    <TechnologiesPageClient
      dict={dict}
      locale={routeLocale} // atau routeLocale, sesuai kebutuhan UI-mu
    />
  );
}