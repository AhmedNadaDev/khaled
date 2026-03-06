"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HubBuildFor from "@/components/templates/hub-build-for";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import SuiteCarouselAccessories from "@/components/templates/suite-carousel-accessories";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface SmartMirrorTechPageClientProps {
  dict: any;
  locale: string;
}

const SmartMirrorTechPageClient = ({ dict, locale }: SmartMirrorTechPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-white relative`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} />
      </div>

      {/* Hero Section */}
      <HubHero
        hubName="Smart Mirror Technology"
        title="The Future of Beauty Retail"
        subtitle="Transform your store with our AI-powered smart mirror that delivers personalized virtual try-on experiences and drives sales conversion."
        dict={dict}
        locale={locale}
      />

      <HubWhyChoose
        dict={dict}
        locale={locale}
      />

      <SuiteCarouselAccessories
        dict={dict}
        locale={locale}
      />
      <HubBuildFor
        dict={dict}
        locale={locale}
      />

      {/* Statistics Section */}
      <HubStatistic
        dict={dict}
        locale={locale}
      />

      {/* Tech Launch Section - VTO Gate */}
      <TechLaunchSection
        dict={dict}
        locale={locale}
      />

      <WhatBrandsSay dict={dict} locale={locale}/>
      <Footer dict={dict} />
    </div>
  );
};

export default SmartMirrorTechPageClient;
