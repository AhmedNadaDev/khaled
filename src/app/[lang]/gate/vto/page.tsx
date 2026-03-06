import type { Locale } from "@/i18n-config";
import VTOGateClientPage from "./client-page";
import { getDictionary } from "@/dictionaries/dictionaries";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function VTOGatePage(props: PageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  const dict = await getDictionary(routeLocale);

  return <VTOGateClientPage dict={dict} locale={routeLocale} />;
}
