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

interface RingsPageClientProps {
  dict: any;
  locale: string;
}

const RingsPageClient = ({ dict, locale }: RingsPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.rings?.hero?.suiteName || "Rings VTO"}
        title={dict.rings?.hero?.title || "Try On Rings With Perfect Size And Style"}
        description={dict.rings?.hero?.description || "Transform your jewelry shopping with AI-powered Rings VTO technology. Let users experiment with different ring styles, sizes, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.rings?.techName ?? techOverviewData.en?.rings?.techName ?? "Rings"}
        whatIsText={techOverviewData[locale]?.rings?.whatIsText ?? techOverviewData.en?.rings?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.rings?.whyMattersText ?? techOverviewData.en?.rings?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.rings?.imageUrl ?? techOverviewData.en?.rings?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.rings?.leftColumnFeatures ?? techFeaturesData.en?.rings?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.rings?.rightColumnFeatures ?? techFeaturesData.en?.rings?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.rings.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default RingsPageClient;
