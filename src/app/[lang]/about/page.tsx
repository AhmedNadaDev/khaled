import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import AboutPageClient from "./about-page-client";

interface AboutPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function AboutUsPage(props: AboutPageProps) {
  const { lang } = await props.params;
  console.log("lang:", lang);

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  return <AboutPageClient locale={routeLocale} dict={dict}/>;
}