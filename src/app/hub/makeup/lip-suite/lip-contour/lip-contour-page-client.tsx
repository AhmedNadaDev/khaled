"use client";

import AnimatedLines from "@/components/AnimatedLines";
import { Footer } from "@/components/templates/footer";
import LipContourOverviewSection from "@/components/sections/lip-contour-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LipContourPageClientProps {
  dict: {
    lipContour: {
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
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      launchGates: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchHubs: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchTechnologies: {
        title: string;
        description: string;
        buttonText: string;
      };
      supportedPlatforms: string;
      bestOffer: string;
    };
  };
  locale: string;
}

const LipContourPageClient = ({ dict, locale }: LipContourPageClientProps) => {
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
        suiteName={dict.lipContour?.hero?.suiteName || "Lip Contour VTO"}
        title={
          dict.lipContour?.hero?.title ||
          "Help Your Customers Find Their Perfect Lip Liner Instantly."
        }
        description={
          dict.lipContour?.hero?.description ||
          "Elevate your digital beauty experience with real-time AI-powered Lip Contour Try-On. Whether through live camera, uploaded image, or video, users can try on a wide range of lip liner styles and shades with ultra-realistic results"
        }
        image="/images/lip-contour.gif"
        dict={dict}
        locale={locale}
      />
      <LipContourOverviewSection dict={dict} locale={locale} />
      <TechFeatures image="/images/Fire2.png" dict={dict} locale={locale} />

      <AnimatedLines primaryColor="#1B4A82" secondaryColor="#0E1221" />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        techName={dict.lipContour.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LipContourPageClient;
