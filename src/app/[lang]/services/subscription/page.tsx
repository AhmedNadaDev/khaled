import type { Locale } from "@/i18n-config";
import SubscriptionPageClient from "./subscription-page-client";
import { getDictionary } from "@/dictionaries/dictionaries";

interface SubscriptionPageProps {
  params: Promise<{ lang: Locale }>;
}

export default async function SubscriptionPage(props: SubscriptionPageProps) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return <SubscriptionPageClient locale={lang} dict={dict} />;
}
