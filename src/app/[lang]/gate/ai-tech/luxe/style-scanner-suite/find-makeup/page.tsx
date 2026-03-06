import type { Locale } from "@/i18n-config";
import PageClient from "./page-client";
import { getDictionary } from "@/dictionaries/dictionaries";

interface Props {
  params: Promise<{ lang: Locale }>;
}

export default async function Page(props: Props) {
  // 1. Resolve params (Server-side only)
  const { lang } = await props.params;

  // 2. Determine locale
  const routeLocale: Locale = (["en", "ar"] as const).includes(lang)
    ? lang
    : "en";

  // 3. Fetch Dictionary (Server-side only)
  const dict = await getDictionary(routeLocale);

  // 4. Render Client View and pass data
  return <PageClient routeLocale={routeLocale} dict={dict} />;
}
