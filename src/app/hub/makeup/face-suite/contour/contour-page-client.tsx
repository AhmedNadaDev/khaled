"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesContour from "@/components/templates/tech-features-contour";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ContourPageClientProps {
  dict: {
    contour: {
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

const ContourPageClient = ({ dict, locale }: ContourPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.contour?.hero?.suiteName || "Contour VTO"}
        title={
          dict.contour?.hero?.title ||
          "Sculpt And Define Your Features With Precision"
        }
        description={
          dict.contour?.hero?.description ||
          "Transform your face shape with AI-powered Contour VTO technology. Let users experiment with different contouring techniques, shades, and placement to create the perfect sculpted look with ultra-realistic results."
        }
        image="/images/contour.gif"
        dict={dict}
      />
      <TechFeaturesContour dict={dict} locale={locale} />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.contour.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ContourPageClient;
