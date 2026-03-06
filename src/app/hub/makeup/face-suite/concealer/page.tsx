import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ConcealerPageClient from "./concealer-page-client";

interface ConcealerPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function ConcealerPage(props: ConcealerPageProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  
  return (
    <ConcealerPageClient
      dict={dict}
      locale={routeLocale}
    />
  );
}
