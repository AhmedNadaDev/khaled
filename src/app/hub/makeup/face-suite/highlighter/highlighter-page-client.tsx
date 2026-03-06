"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesHighlighter from "@/components/templates/tech-features-highlighter";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface HighlighterPageClientProps {
  dict: {
    highlighter: {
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

const HighlighterPageClient = ({
  dict,
  locale,
}: HighlighterPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.highlighter?.hero?.suiteName || "Highlighter VTO"}
        title={
          dict.highlighter?.hero?.title ||
          "Illuminate And Enhance Your Best Features"
        }
        description={
          dict.highlighter?.hero?.description ||
          "Transform your glow game with AI-powered Highlighter VTO technology. Let users experiment with different highlighter shades, finishes, and placement to create the perfect luminous look with ultra-realistic results."
        }
        image="/images/highlighter.gif"
        dict={dict}
      />
      <TechFeaturesHighlighter dict={dict} locale={locale} />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA
        techName={dict.highlighter.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HighlighterPageClient;
