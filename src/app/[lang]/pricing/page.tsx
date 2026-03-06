import { getDictionary } from "@/dictionaries/dictionaries"
import PricingPageClient from "./pricing-page-client"

interface PricingPageProps {
  params: Promise<{ lang: string }>
}

export default async function PricingPage({ params }: PricingPageProps) {
  const { lang } = await params
  const dict = await getDictionary(lang as any)

  return <PricingPageClient dict={dict} locale={lang} />
}