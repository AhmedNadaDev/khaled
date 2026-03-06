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
      <HubHero hubName="Face" title="Everything Your Customers Need to Perfect Their Face" description="The Face Hub uses AI + AR to let customers analyze their facial features, get personalized recommendations, and discover their unique characteristics in real time via camera or uploads, creating a clean, interactive face experience that boosts confidence and self-awareness." image="/images/hub/1.gif" />
      <HubWhatIsMakeup hubName="Face" whatIsText="Face analysis technology that uses AI to analyze facial features, detect personality traits, and provide personalized beauty recommendations" whyMattersText="Help customers understand their unique facial characteristics and get personalized insights for better self-awareness and confidence" />
      <HubSuites hubName="Face" />
      <MakeupKeyFeatures hubName="Face" />
      <HubBuildForMakeup hubName="Face" />
      <HubStatistic />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
