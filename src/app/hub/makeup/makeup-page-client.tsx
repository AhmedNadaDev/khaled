"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites, {
  type SuiteConfigMap,
} from "@/components/templates/hub-suites";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";

const MAKEUP_CONFIG: SuiteConfigMap = {
  1: {
    image: "/images/hub/lips.png",
    path: "/hub/makeup/lip-suite",
  },
  2: { image: "/images/hub/eye.jpg", path: "/hub/makeup/eye-suite" },
  3: { image: "/images/hub/makeup-face.png", path: "/hub/makeup/face-suite" },
};

interface MakeupPageClientProps {
  dict: {
    makeupHub: {
      title: string;
      subtitle: string;
      hubName: string;
      whyChoose: {
        title: string;
        description: string;
        items: Array<{ title: string; description: string }>;
      };
      buildFor: {
        title: string;
        description: string;
        items: Array<{ title: string; description: string }>;
      };
      statistics: {
        title: string;
        items: Array<{ number: string; label: string }>;
      };
    };
    hubWhyChoose?: {
      title: string;
      cards: Array<{
        id: number;
        title: string;
        description: string;
        gradient: string;
        border: string;
        bg: string;
        glow: string;
      }>;
    };
    hubStatistic?: {
      title: string;
      statistics: Array<{
        percentage: string;
        title: string;
        description: string;
      }>;
    };
    hubSuites?: {
      title: string;
      description: string;
      buttons: {
        explore: string;
        plansAndPrices: string;
        tryDemo: string;
      };
      suites: Array<{
        id: number;
        title: string;
        // Updated this to string[] to match your HubSuites component mapping
        description: string[];
      }>;
    };
    hubBuildForMakeup?: {
      title: string;
      cards: Array<{
        id: number;
        title: string;
        description: string;
        color: string;
      }>;
    };
    hubHero?: {
      hubText: string;
      plansAndPrices: string;
      tryDemo: string;
    };
    suiteReadyToLaunch?: {
      title: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      getWebSDK: string;
      getMobileSDK: string;
    };
    auroraPlatforms?: {
      title: string;
      subtitle: string;
      description: string;
      sdkOptions: {
        website: {
          title: string;
        };
        mobile: {
          title: string;
        };
      };
      platforms: Array<{
        name: string;
        logo: string;
      }>;
    };
    whatBrandsSay?: {
      title: string;
      description: string;
      testimonials: Array<{
        id: number;
        brand: string;
        quote: string;
        gradient: string;
      }>;
    };
  };
  locale: string;
}

const MakeupPageClient = ({ dict, locale }: MakeupPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark relative min-h-screen text-white`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        hubName={dict.makeupHub.hubName}
        title={dict.makeupHub.title}
        subtitle={dict.makeupHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <HubWhatIsMakeup dict={dict} locale={locale} />

      {/* Product Suites Section */}
      <HubSuites
        data={dict.hubSuites}
        locale={locale}
        suiteConfig={MAKEUP_CONFIG}
      />

      <MakeupKeyFeatures dict={dict} locale={locale} />

      <HubBuildForMakeup dict={dict} locale={locale} />

      {/* Statistics Section */}
      <HubStatistic dict={dict} locale={locale} />

      <TechLaunchSection dict={dict} locale={locale} />

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default MakeupPageClient;
