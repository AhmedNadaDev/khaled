"use client";

import { Footer } from "@/components/templates/footer";
import MascaraOverviewSection from "@/components/sections/mascara-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesMascara from "@/components/templates/tech-features-mascara";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface MascaraPageClientProps {
  dict: {
    mascara: {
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

const MascaraPageClient = ({ dict, locale }: MascaraPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    mascara: {
      leftColumnFeatures: dict.mascara.features.leftColumn,
      rightColumnFeatures: dict.mascara.features.rightColumn,
    },
  };

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.mascara?.hero?.suiteName || "Mascara VTO"}
        title={dict.mascara?.hero?.title || dict.mascara.title}
        description={
          dict.mascara?.hero?.description || dict.mascara.description
        }
        image="/images/mascara.gif"
        dict={dict}
      />
      <MascaraOverviewSection dict={dict} locale={locale} />
      <TechFeaturesMascara
        dict={dict}
        leftColumnFeatures={techFeaturesData.mascara.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.mascara.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA techName={dict.mascara.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default MascaraPageClient;
