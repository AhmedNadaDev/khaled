 

import { getDictionary  } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import CrawnsPageClient from "./crawns-page-client";

interface crawnspageProps {
  params: Promise<{ lang: Locale }>;
}
 
export default async function CrawnsPage( props: crawnspageProps) {

   const { lang } = await props.params;

  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";


  const dict = await getDictionary(routeLocale);


  return <CrawnsPageClient dict={dict} locale={routeLocale} />;
 

}
