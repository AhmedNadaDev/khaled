import { getDictionary } from "@/dictionaries/dictionaries";
import MixAndMatchSuitePageClient from "./mix-and-match-suite-page-client";

export default async function Page({ params }: { params: { lang: "en" | "ar" } }) {
  const dict = await getDictionary(params.lang);
  
  return <MixAndMatchSuitePageClient dict={dict} locale={params.lang} />;
}
