"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechHero from "@/components/templates/tech-hero";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechOverview from "@/components/templates/tech-overview";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <TechHero techName="AI Shop" title="Immersive, high-converting online AI shopping experience" description="Give your customers the power to shop with AI assistance digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="AI Shop"
        whatIsText="An intelligent AI-powered shopping solution that provides personalized product recommendations and seamless shopping experiences using advanced recommendation technology."
        whyMattersText="Personalized shopping experiences help users find products they love while saving time and effort. This technology provides intelligent recommendations for better shopping decisions."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Recommendations",
            description: "Advanced artificial intelligence provides personalized product recommendations"
          },
          {
            title: "Smart Search",
            description: "Intelligent search functionality that understands your preferences and needs"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Experience",
            description: "Customized shopping experience tailored to your individual preferences"
          },
          {
            title: "Seamless Integration",
            description: "Smooth integration with existing shopping platforms and workflows"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="AI Shop" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}