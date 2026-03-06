import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ARHomePageClient from "./ar-home-page-client";

interface ARHomePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ARHomePage(props: ARHomePageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);
  
  return <ARHomePageClient dict={dict} locale={routeLocale} />;
}
