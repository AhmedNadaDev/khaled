"use client";

import EyebrowOverviewSection from "@/components/sections/eyebrow-overview-section";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesEyebrow from "@/components/templates/tech-features-eyebrow";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechOverview from "@/components/templates/tech-overview";

interface EyebrowPageClientProps {
  dict: {
    eyebrow: {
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

const EyebrowPageClient = ({ dict, locale }: EyebrowPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    eyebrow: {
      leftColumnFeatures: dict.eyebrow.features.leftColumn,
      rightColumnFeatures: dict.eyebrow.features.rightColumn,
    },
  };

  const techOverviewData = {
    eyebrow: {
      techName: dict.eyebrow.techName,
      whatIsText: dict.eyebrow.whatIsText,
      whyMattersText: dict.eyebrow.whyMattersText,
      imageUrl: "/images/hub/3.png",
    },
  };

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.eyebrow?.hero?.suiteName || "Eyebrow VTO"}
        title={dict.eyebrow?.hero?.title || dict.eyebrow.title}
        description={
          dict.eyebrow?.hero?.description || dict.eyebrow.description
        }
        image="/images/eyebrow.gif"
        dict={dict}
      />
      <EyebrowOverviewSection dict={dict} locale={locale} />
      <TechFeaturesEyebrow
        dict={dict}
        leftColumnFeatures={techFeaturesData.eyebrow.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.eyebrow.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA techName={dict.eyebrow.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyebrowPageClient;
