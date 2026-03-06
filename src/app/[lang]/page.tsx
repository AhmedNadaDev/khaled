import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import { HomePageClient } from "./home-page-client";
interface HomePageProps {
  // ⬅️ params sekarang Promise
  params: Promise<{ lang: Locale }>;
}

export default async function HomePage(props: HomePageProps) {
  
  const { lang } = await props.params;
  console.log("lang:", lang);
  
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);
  
  const dict = await getDictionary(routeLocale);

  // console.log("negotiatedLocale:", dict);
  return (
    <HomePageClient
      dict={dict}
      locale={routeLocale} // atau routeLocale, sesuai kebutuhan UI-mu
    />
  );
}