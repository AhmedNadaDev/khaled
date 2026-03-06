import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PersonaGlowPageClient from "./persona-glow-page-client";

interface PersonaGlowPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function PersonaGlowPage(props: PersonaGlowPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <PersonaGlowPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
