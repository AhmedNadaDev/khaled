import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceMatchPageClient from "./face-match-page-client";

interface FaceMatchPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceMatchPage(props: FaceMatchPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FaceMatchPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
