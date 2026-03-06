import type { Locale } from "@/i18n-config";
import WayfinderPageClient from "./wayfinder-page-client";
import { getDictionary } from "@/dictionaries/dictionaries";

interface WayfinderPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function WayfinderPage(props: WayfinderPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <WayfinderPageClient locale={lang} dict={dict} />;
}
