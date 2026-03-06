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
      <HubHero hubName="Luxe" title="Everything Your Customers Need to Perfect Their Luxury Style" description="The Luxe Hub uses AI + AR to let customers discover luxury styles, create sophisticated looks, and curate high-end fashion collections in real time via camera or uploads, creating a clean, interactive luxury experience that boosts elegance and style confidence." image="/images/hub/1.gif" />
      <HubWhatIsMakeup hubName="Luxe" whatIsText="Luxury style technology that uses AI to analyze fashion preferences, curate high-end looks, and provide personalized luxury recommendations" whyMattersText="Help customers discover their luxury style and create sophisticated, elegant looks that reflect their refined taste and personality" />
      <HubSuites hubName="Luxe" />
      <MakeupKeyFeatures hubName="Luxe" />
      <HubBuildForMakeup hubName="Luxe" />
      <HubStatistic />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
