import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SunGlassesPageClient from "./sun-glasses-page-client";

interface SunGlassesPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SunGlassesPage({ params }: SunGlassesPageProps) {
  // params is a Promise<{ lang: Locale }>, so we need to await it
  const { lang } = await params;
  // Use lang from the URL as the locale for both dictionary and client
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  return (
    <SunGlassesPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}