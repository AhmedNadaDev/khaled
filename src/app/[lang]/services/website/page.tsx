import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import WebsitePageClient from "./website-page-client";

interface BuildWebsitePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function BuildWebsitePage(props: BuildWebsitePageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <WebsitePageClient locale={lang} dict={dict} />;
}