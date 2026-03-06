import type { Locale } from "@/i18n-config";
import MultimediaPageClient from "./multimedia-page-client";
import { getDictionary } from "@/dictionaries/dictionaries";

interface MultimediaPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function MultimediaPage(props: MultimediaPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <MultimediaPageClient locale={lang} dict={dict} />;
}
