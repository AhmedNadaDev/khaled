import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import BackendPageClient from "./backend-page-client";

interface BackendPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BackendPage(props: BackendPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <BackendPageClient locale={lang} dict={dict} />;
}