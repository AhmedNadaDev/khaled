import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import VirtualToursPageClient from "./360-virtual-tours-page-client";

interface VirtualToursPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function VirtualToursPage(props: VirtualToursPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <VirtualToursPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
