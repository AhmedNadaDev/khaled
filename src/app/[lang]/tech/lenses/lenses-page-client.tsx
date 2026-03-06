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

interface LensesPageClientProps {
  dict: any;
  locale: string;
}

const LensesPageClient = ({ dict, locale }: LensesPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.lenses?.hero?.suiteName || "Lenses VTO"}
        title={dict.lenses?.hero?.title || "Try On Contact Lenses With Perfect Fit"}
        description={dict.lenses?.hero?.description || "Transform your contact lens shopping with AI-powered Lenses VTO technology. Let users experiment with different lens colors, styles, and effects to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.lenses?.techName ?? techOverviewData.en?.lenses?.techName ?? "Lenses"}
        whatIsText={techOverviewData[locale]?.lenses?.whatIsText ?? techOverviewData.en?.lenses?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.lenses?.whyMattersText ?? techOverviewData.en?.lenses?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.lenses?.imageUrl ?? techOverviewData.en?.lenses?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.lenses?.leftColumnFeatures ?? techFeaturesData.en?.lenses?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.lenses?.rightColumnFeatures ?? techFeaturesData.en?.lenses?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.lenses.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LensesPageClient;
