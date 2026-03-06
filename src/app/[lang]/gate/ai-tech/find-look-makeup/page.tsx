import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import FindLookMakeupPageClient from "./find-look-makeup-page-client";

interface FindLookMakeupPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FindLookMakeupPage(props: FindLookMakeupPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <FindLookMakeupPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
