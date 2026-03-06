"use client";

import BlusherOverviewSection from "@/components/sections/blusher-overview-section";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesBlusher from "@/components/templates/tech-features-blusher";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface BlusherPageClientProps {
  dict: {
    blusher: {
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

const BlusherPageClient = ({ dict, locale }: BlusherPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.blusher?.hero?.suiteName || "Blusher VTO"}
        title={
          dict.blusher?.hero?.title ||
          "Add Natural Flush And Warmth To Your Cheeks"
        }
        description={
          dict.blusher?.hero?.description ||
          "Transform your cheek game with AI-powered Blusher VTO technology. Let users experiment with different blush colors, finishes, and placement to create the perfect natural flush with ultra-realistic results."
        }
        image="/images/blusher.gif"
        dict={dict}
      />
      <BlusherOverviewSection dict={dict} locale={locale} />
      <TechFeaturesBlusher />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.blusher.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BlusherPageClient;
