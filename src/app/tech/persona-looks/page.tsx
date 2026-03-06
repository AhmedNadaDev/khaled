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
      <TechHero techName="Persona Looks" title="Immersive, high-converting online persona looks creation" description="Give your customers the power to create their persona looks digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Persona Looks"
        whatIsText="An intelligent solution that creates personalized looks and style combinations based on individual preferences and body type using AI technology for perfect style matching."
        whyMattersText="Creating cohesive and flattering looks requires understanding of color theory, body shape, and personal preferences. This technology simplifies the process."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Look Creation",
            description: "Advanced artificial intelligence creates personalized looks based on your preferences"
          },
          {
            title: "Style Coordination",
            description: "Intelligent coordination of colors, patterns, and styles for cohesive looks"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Body Type Optimization",
            description: "Optimized looks that flatter your specific body type and proportions"
          },
          {
            title: "Trend Integration",
            description: "Seamlessly integrate current trends with your personal style preferences"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Persona Looks" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}