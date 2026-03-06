"use client";

import { Footer } from "@/components/templates/footer";
import FoundationOverviewSection from "@/components/sections/foundation-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesFoundation from "@/components/templates/tech-features-foundation";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface FoundationPageClientProps {
  dict: {
    foundation: {
      techName: string;
      title: string;
      description: string;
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
    suiteReadyToLaunch?: {
      title?: string;
      subtitle?: string;
      description?: string;
      webPlatforms?: string;
      mobilePlatforms?: string;
      getWebSDK?: string;
      getMobileSDK?: string;
    };
  };
  locale: string;
}

const FoundationPageClient = ({ dict, locale }: FoundationPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.foundation?.hero?.suiteName || "Foundation VTO"}
        title={
          dict.foundation?.hero?.title ||
          "Find Your Perfect Base Match Instantly"
        }
        description={
          dict.foundation?.hero?.description ||
          "Transform your base makeup with AI-powered Foundation VTO technology. Let users experiment with different foundation shades, finishes, and coverage levels to find their perfect match with ultra-realistic results."
        }
        image="/images/foundation.gif"
        dict={dict}
      />
      <FoundationOverviewSection dict={dict} locale={locale} />
      <TechFeaturesFoundation dict={dict} locale={locale} />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA
        techName={dict.foundation.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default FoundationPageClient;
