"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites from "@/components/templates/hub-suites";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  return (
      <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
              </div>
      <HubHero hubName="Skin" title="Everything Your Customers Need to Perfect Their Skin" description="The Skin Hub uses AI + AR to let customers analyze their skin condition, get personalized skincare recommendations, and track skin health in real time via camera or uploads, creating a clean, interactive skincare experience that boosts skin confidence and health awareness." image="/images/hub/1.gif" />
      <HubWhatIsMakeup hubName="Skin" whatIsText="Skin analysis technology that uses AI to analyze skin condition, detect concerns, and provide personalized skincare recommendations" whyMattersText="Help customers understand their skin health and get personalized skincare solutions for better skin confidence and wellness" />
      <HubSuites hubName="Skin" />
      <MakeupKeyFeatures hubName="Skin" />
      <HubBuildForMakeup hubName="Skin" />
      <HubStatistic />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
