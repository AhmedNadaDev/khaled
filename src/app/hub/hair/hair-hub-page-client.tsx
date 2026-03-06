"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HubBuildForHair from "@/components/templates/hub-build-for-hair";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import SuiteCarouselHair from "@/components/templates/suite-carousel-hair";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface HairHubPageClientProps {
  dict: {
    hairHub: {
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
    hubHero?: {
      hubText: string;
      plansAndPrices: string;
      tryDemo: string;
    };
    hubWhyChoose?: {
      title: string;
      cards: Array<{ id: number; title: string; description: string; gradient: string; border: string; bg: string; glow: string }>;
    };
    hubStatistic?: {
      title: string;
      statistics: Array<{ percentage: string; title: string; description: string }>;
    };
    whatBrandsSay?: {
      title: string;
      description: string;
      testimonials: Array<{ id: number; brand: string; quote: string; gradient: string }>;
    };
    suiteCarouselHair?: {
      title: string;
      description: string;
      slides: Array<{ key: string; title: string; subtitle: string; description: string; image: string; link: string }>;
      buttons: {
        explore: string;
        howItWorks: string;
      };
    };
    hubBuildForHair?: {
      title: string;
      cards: Array<{ title: string; description: string }>;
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

const HairHubPageClient = ({ dict, locale }: HairHubPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-white relative`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        dict={{ hubHero: dict.hubHero }}
        locale={locale}
        hubName={dict.hairHub.hubName}
        title={dict.hairHub.title}
        subtitle={dict.hairHub.subtitle}
      />

      <HubWhyChoose
        dict={{ hubWhyChoose: dict.hubWhyChoose }}
        locale={locale}
      />

      <SuiteCarouselHair
        dict={{ suiteCarouselHair: dict.suiteCarouselHair }}
        locale={locale}
      />

      <HubBuildForHair
        dict={{ hubBuildForHair: dict.hubBuildForHair }}
        locale={locale}
      />

      {/* Statistics Section */}
      <HubStatistic
        dict={{ hubStatistic: dict.hubStatistic }}
        locale={locale}
      />

      {/* Background Gradient Overlays */}
      <SuiteReadyToLaunch
        dict={dict}
        locale={locale}
      />
      <WhatBrandsSay
        dict={{ whatBrandsSay: dict.whatBrandsSay }}
        locale={locale}
      />

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HairHubPageClient;
