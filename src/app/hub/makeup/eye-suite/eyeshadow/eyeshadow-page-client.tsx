"use client";

import EyeshadowOverviewSection from "@/components/sections/eyeshadow-overview-section";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesEyeshadow from "@/components/templates/tech-features-eyeshadow";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface EyeshadowPageClientProps {
  dict: {
    eyeshadow: {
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

const EyeshadowPageClient = ({ dict, locale }: EyeshadowPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    eyeshadow: {
      leftColumnFeatures: dict.eyeshadow.features.leftColumn,
      rightColumnFeatures: dict.eyeshadow.features.rightColumn,
    },
  };

  const techOverviewData = {
    eyeshadow: {
      techName: dict.eyeshadow.techName,
      whatIsText: dict.eyeshadow.whatIsText,
      whyMattersText: dict.eyeshadow.whyMattersText,
      imageUrl: "/images/hub/3.png",
    },
  };

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.eyeshadow?.hero?.suiteName || "Eyeshadow VTO"}
        title={dict.eyeshadow?.hero?.title || dict.eyeshadow.title}
        description={
          dict.eyeshadow?.hero?.description || dict.eyeshadow.description
        }
        image="/images/eyeshadow.gif"
        dict={dict}
      />
      <EyeshadowOverviewSection dict={dict} locale={locale} />
      <TechFeaturesEyeshadow
        dict={dict}
        leftColumnFeatures={techFeaturesData.eyeshadow.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.eyeshadow.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA techName={dict.eyeshadow.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyeshadowPageClient;
