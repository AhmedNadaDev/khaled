import { getDictionary, getLocal } from "@/dictionaries/dictionaries";
import type { Locale } from "@/i18n-config";
import SmartMirrorLayoutClient from "./smart-mirror-layout-client";

interface SmartMirrorLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: Locale }>;
}

export default async function SmartMirrorLayout(props: SmartMirrorLayoutProps) {
  const { lang } = await props.params;
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang) ? lang : "en";
  const dict = await getDictionary(routeLocale);
  const negotiatedLocale = await getLocal();

  return (
    <SmartMirrorLayoutClient
      dict={dict}
      locale={negotiatedLocale}
    >
      {props.children}
    </SmartMirrorLayoutClient>
  );
}
