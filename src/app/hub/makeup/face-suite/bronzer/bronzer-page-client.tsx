"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesBronzer from "@/components/templates/tech-features-bronzer";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface BronzerPageClientProps {
  dict: {
    bronzer: {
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

const BronzerPageClient = ({ dict, locale }: BronzerPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.bronzer?.hero?.suiteName || "Bronzer VTO"}
        title={
          dict.bronzer?.hero?.title || "Achieve That Perfect Sun-Kissed Glow"
        }
        description={
          dict.bronzer?.hero?.description ||
          "Transform your complexion with AI-powered Bronzer VTO technology. Let users experiment with different bronzer shades, finishes, and application techniques to create the perfect sun-kissed look with ultra-realistic results."
        }
        image="/images/hub/1.gif"
        dict={dict}
      />
      <TechFeaturesBronzer dict={dict} locale={locale} />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.bronzer.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BronzerPageClient;
