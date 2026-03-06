import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceStylistPageClient from "./face-stylist-page-client";

interface FaceStylistPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceStylistPage(props: FaceStylistPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FaceStylistPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
