import FrameworkPageClient from "./framework-page-client";
import type { Locale } from "@/i18n-config";
import { getDictionary } from "@/dictionaries/dictionaries";

interface FrameworkPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function FrameworkPage(props: FrameworkPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <FrameworkPageClient locale={lang} dict={dict} />;
}
