import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BanglesPageClient from "./bangles-page-client";

interface BanglesPageProps {
  // ⬅️ params sekarang Promise
  params: Promise<{ lang: Locale }>;
}

export default async function BanglesPage(props: BanglesPageProps) {
  
  const { lang } = await props.params;
  console.log("lang:", lang);
  
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);
  
  const dict = await getDictionary(routeLocale);

  
  const negotiatedLocale = await getLocal(); // mis. dari Accept-Language atau logic lain
  // console.log("negotiatedLocale:", dict);
  return (
    <BanglesPageClient
      dict={dict}
      locale={routeLocale} // atau routeLocale, sesuai kebutuhan UI-mu
    />
  );
}