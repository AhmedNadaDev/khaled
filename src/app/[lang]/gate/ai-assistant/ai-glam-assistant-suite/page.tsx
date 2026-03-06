 
 
import type { Locale } from "@/i18n-config";
 
import { getDictionary } from "@/dictionaries/dictionaries";
import ClientPage from "./client-page";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function page(props: PageProps) {
  const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);

  const dict = await getDictionary(routeLocale);

  return (
    <ClientPage dict={dict} locale={routeLocale} />
  );
}
