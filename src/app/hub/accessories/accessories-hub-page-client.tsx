"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildFor from "@/components/templates/hub-build-for";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarouselAccessories from "@/components/templates/suite-carousel-accessories";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface AccessoriesHubPageClientProps {
  dict: any;
  locale: string;
}

const AccessoriesHubPageClient = ({
  dict,
  locale,
}: AccessoriesHubPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark relative min-h-screen text-white`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        hubName={dict.accessoriesHub.hubName}
        title={dict.accessoriesHub.title}
        subtitle={dict.accessoriesHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <HubWhyChoose dict={dict} locale={locale} />

      <SuiteCarouselAccessories dict={dict} locale={locale} />
      <HubBuildFor dict={dict} locale={locale} />

      {/* Statistics Section */}
      <HubStatistic dict={dict} locale={locale} />

      {/* Background Gradient Overlays */}
      <SuiteReadyToLaunch dict={dict} locale={locale} />

      <WhatBrandsSay dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default AccessoriesHubPageClient;
