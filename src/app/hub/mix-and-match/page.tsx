"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites from "@/components/templates/hub-suites";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

// Default dictionary data for hub pages
const defaultDict = {
  techLaunchSection: {
    title: "Are You Ready To Launch",
    titleHighlight: "VTO Gate",
    subtitle: "?",
    description:
      "SDKs and Plugins for Smooth Integration in Websites & Mobile Applications. Whether you're running an online store or a mobile app, we've got you covered.",
    webPlatforms: "Web Platforms",
    mobilePlatforms: "Mobile Platforms",
    sdkText: "SDKs",
    contactUsButton: "Contact Us",
    launchGates: {
      title: "Launch Gates",
      description:
        "Explore our comprehensive suite of technology gates designed to enhance your digital experience.",
      buttonText: "Explore Gates",
    },
    launchHubs: {
      title: "Launch Hubs",
      description:
        "Discover specialized hubs tailored for specific industries and use cases.",
      buttonText: "Explore Hubs",
    },
    launchTechnologies: {
      title: "Launch Technologies",
      description:
        "Access cutting-edge technologies to power your applications.",
      buttonText: "Explore Technologies",
    },
    supportedPlatforms: "Supported on all major platforms",
  },
};

export default function Page() {
  return (
    <div className="bg-nova-dark relative min-h-screen text-white">
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      {/* Hero Section */}
      <HubHero
        hubName="Mix-and-Match"
        title="A Smart Gateway to an all-in-one Virtual Mix-and-Match Experience."
        subtitle="Mix-and-Match Hub is a comprehensive beauty tech solution that redefines the shopping journey. Powered by cutting-edge AI, AR, VR  & VTO. "
      />

      {/* What is Mix-and-Match Hub Section */}
      <HubWhatIsMakeup />

      {/* <HubWhyChoose /> */}

      {/* Product Suites Section */}
      <HubSuites />

      {/* Key Features Section */}
      <MakeupKeyFeatures />

      <HubBuildForMakeup />

      {/* Statistics Section */}
      <HubStatistic />

      {/* Tech Launch Section */}
      <TechLaunchSection dict={defaultDict} locale="en" />

      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
