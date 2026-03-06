import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import ServicesAppPageClient from "./services-app-page-client";

interface ServicesAppPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BuildAppPage(props: ServicesAppPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <ServicesAppPageClient locale={lang} dict={dict} />;
}