import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SmartMirrorTechPageClient from "./smart-mirror-tech-page-client";

interface SmartMirrorTechPageProps {
  // ⬅️ params sekarang Promise
  params: Promise<{ lang: Locale }>;
}

export default async function SmartMirrorTechPage(props: SmartMirrorTechPageProps) {
  
  const { lang } = await props.params;
  console.log("lang:", lang);
  
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  console.log("routeLocale:", routeLocale);
  
  const dict = await getDictionary(routeLocale);

  
  const negotiatedLocale = await getLocal();
  // console.log("negotiatedLocale:", dict);
  return (
    <SmartMirrorTechPageClient
      dict={dict}
      locale={negotiatedLocale} // atau routeLocale, sesuai kebutuhan UI-mu
    />
  );
}
