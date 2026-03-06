import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PersonaLooksPageClient from "./persona-looks-page-client";

interface PersonaLooksPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function PersonaLooksPage(props: PersonaLooksPageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <PersonaLooksPageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
