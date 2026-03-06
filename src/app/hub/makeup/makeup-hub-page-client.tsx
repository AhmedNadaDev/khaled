"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import AuroraPlatforms from "@/components/templates/aurora-platforms";
import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites from "@/components/templates/hub-suites";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface MakeupHubPageClientProps {
  dict: any;
  locale: string;
}

const MakeupHubPageClient = ({ dict, locale }: MakeupHubPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-white relative`}>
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

      <HubWhyChoose
        title={dict.makeupHub.whyChoose.title}
        description={dict.makeupHub.whyChoose.description}
        items={dict.makeupHub.whyChoose.items}
      />

      {/* Product Suites Section */}
      <HubSuites />

      <HubBuildForMakeup
        dict={dict}
        locale={locale}
      />

      {/* Statistics Section */}
      <HubStatistic
        title={dict.makeupHub.statistics.title}
        items={dict.makeupHub.statistics.items}
      />

      {/* Background Gradient Overlays */}
      <SuiteReadyToLaunch
        title={dict.suiteReadyToLaunch?.title}
        subtitle={dict.suiteReadyToLaunch?.subtitle}
        description={dict.suiteReadyToLaunch?.description}
        webPlatforms={dict.suiteReadyToLaunch?.webPlatforms}
        mobilePlatforms={dict.suiteReadyToLaunch?.mobilePlatforms}
        getWebSDK={dict.suiteReadyToLaunch?.getWebSDK}
        getMobileSDK={dict.suiteReadyToLaunch?.getMobileSDK}
      />
      <AuroraPlatforms />
      <WhatBrandsSay />

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default MakeupHubPageClient;
