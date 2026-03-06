"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HubBuildFor from "@/components/templates/hub-build-for";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import WhatBrandsSay from "@/components/templates/what-brands-say";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  return (
    <div className="min-h-screen bg-nova-dark text-white relative">
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      {/* Hero Section */}
      <HubHero hubName="Accesories" title="Your All-in-One Virtual Accessories Experience" subtitle="The Accessories Hub is a complete virtual styling solution that revolutionizes how customers discover, try, and shop for accessories." />
      <HubWhyChoose />

      <HubBuildFor />

      {/* Statistics Section */}
      <HubStatistic />

      {/* Background Gradient Overlays */}
      <SuiteReadyToLaunch dict={defaultTechLaunchDict} />
      <WhatBrandsSay />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
