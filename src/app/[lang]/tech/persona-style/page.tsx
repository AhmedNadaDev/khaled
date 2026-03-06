import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import PersonaStylePageClient from "./persona-style-page-client";

interface PersonaStylePageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function PersonaStylePage(props: PersonaStylePageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";

  const dict = await getDictionary(routeLocale);

  const negotiatedLocale = await getLocal();

  return (
    <PersonaStylePageClient
      dict={dict as any}
      locale={routeLocale}
    />
  );
}
