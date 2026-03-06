"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesConcealer from "@/components/templates/tech-features-concealer";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ConcealerPageClientProps {
  dict: {
    concealer: {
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

const ConcealerPageClient = ({ dict, locale }: ConcealerPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.concealer?.hero?.suiteName || "Concealer VTO"}
        title={
          dict.concealer?.hero?.title ||
          "Perfect Your Base With Flawless Coverage"
        }
        description={
          dict.concealer?.hero?.description ||
          "Transform your base makeup with AI-powered Concealer VTO technology. Let users experiment with different concealer shades, coverage levels, and application techniques to achieve flawless results with ultra-realistic previews."
        }
        image="/images/concealer.gif"
        dict={dict}
      />
      <TechFeaturesConcealer dict={dict} locale={locale} />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.concealer.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ConcealerPageClient;
