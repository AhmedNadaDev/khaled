"use client";

import EyelinerOverviewSection from "@/components/sections/eyeliner-overview-section";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesEyeliner from "@/components/templates/tech-features-eyeliner";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface EyelinerPageClientProps {
  dict: {
    eyeliner: {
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

const EyelinerPageClient = ({ dict, locale }: EyelinerPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    eyeliner: {
      leftColumnFeatures: dict.eyeliner.features.leftColumn,
      rightColumnFeatures: dict.eyeliner.features.rightColumn,
    },
  };

  const techOverviewData = {
    eyeliner: {
      techName: dict.eyeliner.techName,
      whatIsText: dict.eyeliner.whatIsText,
      whyMattersText: dict.eyeliner.whyMattersText,
      imageUrl: "/images/hub/3.png",
    },
  };

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.eyeliner?.hero?.suiteName || "Eyeliner VTO"}
        title={dict.eyeliner?.hero?.title || dict.eyeliner.title}
        description={
          dict.eyeliner?.hero?.description || dict.eyeliner.description
        }
        image="/images/eyeliner.gif"
        dict={dict}
      />
      <EyelinerOverviewSection dict={dict} locale={locale} />
      <TechFeaturesEyeliner
        dict={dict}
        leftColumnFeatures={techFeaturesData.eyeliner.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.eyeliner.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA techName={dict.eyeliner.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyelinerPageClient;
