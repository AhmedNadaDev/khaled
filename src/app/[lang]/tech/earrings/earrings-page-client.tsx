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

interface EarringsPageClientProps {
  dict: any;
  locale: string;
}

const EarringsPageClient = ({ dict, locale }: EarringsPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.earrings?.hero?.suiteName || "Earrings VTO"}
        title={dict.earrings?.hero?.title || "Try On Earrings With Perfect Precision"}
        description={dict.earrings?.hero?.description || "Transform your jewelry shopping with AI-powered Earrings VTO technology. Let users experiment with different earring styles, sizes, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.earrings?.techName ?? techOverviewData.en?.earrings?.techName ?? "Earrings"}
        whatIsText={techOverviewData[locale]?.earrings?.whatIsText ?? techOverviewData.en?.earrings?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.earrings?.whyMattersText ?? techOverviewData.en?.earrings?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.earrings?.imageUrl ?? techOverviewData.en?.earrings?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.earrings?.leftColumnFeatures ?? techFeaturesData.en?.earrings?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.earrings?.rightColumnFeatures ?? techFeaturesData.en?.earrings?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.earrings.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EarringsPageClient;
