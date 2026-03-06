"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import SuiteHero from "@/components/templates/suite-hero";
import TechOverview from "@/components/templates/tech-overview";
import { techFeaturesData } from "@/data/tech-features";
import { techOverviewData } from "@/data/tech-overview";

interface WatchesPageClientProps {
  dict: any;
  locale: string;
}

export default function WatchesPageClient({ dict, locale }: WatchesPageClientProps) {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero 
        suiteName={dict.watches?.hero?.suiteName || "Watches VTO"}
        title={dict.watches?.hero?.title || "Try On Watches With Perfect Size And Style"}
        description={dict.watches?.hero?.description || "Transform your timepiece shopping with AI-powered Watches VTO technology. Let users experiment with different watch styles, sizes, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview 
        techName={techOverviewData[locale]?.watches?.techName ?? techOverviewData.en?.watches?.techName ?? "Watches"}
        whatIsText={techOverviewData[locale]?.watches?.whatIsText ?? techOverviewData.en?.watches?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.watches?.whyMattersText ?? techOverviewData.en?.watches?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.watches?.imageUrl ?? techOverviewData.en?.watches?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures 
        leftColumnFeatures={techFeaturesData[locale]?.watches?.leftColumnFeatures ?? techFeaturesData.en?.watches?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.watches?.rightColumnFeatures ?? techFeaturesData.en?.watches?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName="Watches" dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
}
