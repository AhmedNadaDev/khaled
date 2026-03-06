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

interface BanglesPageClientProps {
  dict: any;
  locale: string;
}

const BanglesPageClient = ({ dict, locale }: BanglesPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.bangles?.hero?.suiteName || "Bangles VTO"}
        title={dict.bangles?.hero?.title || "Try On Bangles With Perfect Fit And Style"}
        description={dict.bangles?.hero?.description || "Transform your jewelry shopping with AI-powered Bangles VTO technology. Let users experiment with different bangle styles, sizes, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.bangles?.techName ?? techOverviewData.en?.bangles?.techName ?? "Bangles"}
        whatIsText={techOverviewData[locale]?.bangles?.whatIsText ?? techOverviewData.en?.bangles?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.bangles?.whyMattersText ?? techOverviewData.en?.bangles?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.bangles?.imageUrl ?? techOverviewData.en?.bangles?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.bangles?.leftColumnFeatures ?? techFeaturesData.en?.bangles?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.bangles?.rightColumnFeatures ?? techFeaturesData.en?.bangles?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.bangles.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BanglesPageClient;
