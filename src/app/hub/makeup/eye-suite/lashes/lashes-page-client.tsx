"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesLashes from "@/components/templates/tech-features-lashes";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LashesPageClientProps {
  dict: {
    lashes: {
      techName: string;
      title: string;
      description: string;
      whatIsText: string;
      whyMattersText: string;
      features: {
        leftColumn: Array<{ title: string; description: string }>;
        rightColumn: Array<{ title: string; description: string }>;
      };
    };
    techHero?: {
      vto?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
    techCTA?: {
      vto?: string;
      title?: string;
      description?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
    techOverview?: {
      title?: string;
      whatIsTechnology?: string;
      whyDoesItMatter?: string;
    };
  };
  locale: string;
}

const LashesPageClient = ({ dict, locale }: LashesPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    lashes: {
      leftColumnFeatures: dict.lashes.features.leftColumn,
      rightColumnFeatures: dict.lashes.features.rightColumn,
    },
  };

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.lashes?.hero?.suiteName || "Lashes VTO"}
        title={dict.lashes?.hero?.title || dict.lashes.title}
        description={dict.lashes?.hero?.description || dict.lashes.description}
        image="/images/lashes.gif"
        dict={dict}
      />
      <TechFeaturesLashes
        dict={dict}
        leftColumnFeatures={techFeaturesData.lashes.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.lashes.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA techName={dict.lashes.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LashesPageClient;
