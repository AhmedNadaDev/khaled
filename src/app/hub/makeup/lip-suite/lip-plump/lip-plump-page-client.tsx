"use client";

import AnimatedLines from "@/components/AnimatedLines";
import { Footer } from "@/components/templates/footer";
import LipPlumpOverviewSection from "@/components/sections/lip-plump-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesLipPlump from "@/components/templates/tech-features-lip-plump";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LipPlumpPageClientProps {
  dict: {
    lipPlump: {
      techName: string;
      title: string;
      description: string;
    };
    techHero?: {
      plansAndPrices: string;
      tryDemo: string;
    };
    techFeatures?: any;
    techBenefits?: any;
    techCTA?: any;
    suiteReadyToLaunch?: {
      title: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      getWebSDK: string;
      getMobileSDK: string;
    };
  };
  locale: string;
}

const LipPlumpPageClient = ({ dict, locale }: LipPlumpPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div
      className={`bg-nova-dark text-nova-text-light min-h-screen ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="absolute inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.lipPlump?.hero?.suiteName || "Lip Plump VTO"}
        title={
          dict.lipPlump?.hero?.title || "Fuller, More Attractive Lips Instantly"
        }
        description={
          dict.lipPlump?.hero?.description ||
          "A smart beauty tool powered by AI and AR that lets users preview lip plumping, augmentation, color & texture effects in real time"
        }
        image="/images/lip-plump.gif"
        dict={dict}
        locale={locale}
      />
      <LipPlumpOverviewSection dict={dict} locale={locale} />
      <TechFeaturesLipPlump
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />

      <AnimatedLines primaryColor="#1B4A82" secondaryColor="#0E1221" />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA techName={dict.lipPlump.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LipPlumpPageClient;
