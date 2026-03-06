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

interface NailPolishPageClientProps {
  dict: any;
  locale: string;
}

const NailPolishPageClient = ({ dict, locale }: NailPolishPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict["nail-polish"]?.hero?.suiteName || "Nail Polish VTO"}
        title={dict["nail-polish"]?.hero?.title || "Try On Nail Polish With Perfect Colors"}
        description={dict["nail-polish"]?.hero?.description || "Transform your nail art shopping with AI-powered Nail Polish VTO technology. Let users experiment with different nail polish colors, finishes, and designs to find their perfect look with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.["nail-polish"]?.techName ?? techOverviewData.en?.["nail-polish"]?.techName ?? "Nail Polish"}
        whatIsText={techOverviewData[locale]?.["nail-polish"]?.whatIsText ?? techOverviewData.en?.["nail-polish"]?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.["nail-polish"]?.whyMattersText ?? techOverviewData.en?.["nail-polish"]?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.["nail-polish"]?.imageUrl ?? techOverviewData.en?.["nail-polish"]?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.["nail-polish"]?.leftColumnFeatures ?? techFeaturesData.en?.["nail-polish"]?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.["nail-polish"]?.rightColumnFeatures ?? techFeaturesData.en?.["nail-polish"]?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict["nail-polish"].techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default NailPolishPageClient;
