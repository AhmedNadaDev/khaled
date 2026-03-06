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
      <TechHero techName="Persona Style" title="Immersive, high-converting online persona style development" description="Give your customers the power to develop their persona style digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Persona Style"
        whatIsText="An intelligent solution that analyzes personal style preferences and provides personalized fashion recommendations using AI technology to help users discover their unique style."
        whyMattersText="Personal style is unique to each individual, and finding the right look can be challenging. This technology provides personalized recommendations that match your personality."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Style Analysis",
            description: "Advanced artificial intelligence analyzes your personal style preferences and characteristics"
          },
          {
            title: "Personalized Recommendations",
            description: "Customized fashion suggestions based on your unique style profile"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Style Discovery",
            description: "Discover new styles and trends that match your personality and preferences"
          },
          {
            title: "Confidence Building",
            description: "Build confidence in your style choices with intelligent guidance and support"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Persona Style" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}