"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HubBuildForNails from "@/components/templates/hub-build-for-nails";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import SuiteCarouselNails from "@/components/templates/suite-carousel-nails";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface NailsHubPageClientProps {
  dict: {
    nailsHub: {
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

const NailsHubPageClient = ({ dict, locale }: NailsHubPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-white relative`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
      dict={dict}
      locale={locale}
        hubName={dict.nailsHub.hubName}
        title={dict.nailsHub.title}
        subtitle={dict.nailsHub.subtitle}
      />

      <HubWhyChoose
        dict={dict}
        locale={locale}
      />

      {/* Product Suites Section */}
      <SuiteCarouselNails
        dict={dict}
        locale={locale}
      />

      <HubBuildForNails
        dict={dict}
        locale={locale}
      />

      {/* Statistics Section */}
      <HubStatistic
        dict={dict}
        locale={locale}
      />

      {/* Background Gradient Overlays */}
      <SuiteReadyToLaunch
        dict={dict}
        locale={locale}
      />
      <WhatBrandsSay dict={dict} locale={locale}/>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default NailsHubPageClient;
