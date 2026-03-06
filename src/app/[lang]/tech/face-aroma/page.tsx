import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FaceAromaPageClient from "./face-aroma-page-client";

interface FaceAromaPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FaceAromaPage(props: FaceAromaPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FaceAromaPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
