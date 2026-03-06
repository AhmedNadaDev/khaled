import { getDictionary } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import GamePageClient from "./game-page-client";

interface GameDevelopmentPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function GameDevelopmentPage(props: GameDevelopmentPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <GamePageClient locale={lang} dict={dict} />;
}