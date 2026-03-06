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
      <TechHero techName="Perfume Assistant" title="Immersive, high-converting online perfume discovery" description="Give your customers the power to find their perfect scent digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Perfume Assistant"
        whatIsText="An intelligent AI-powered solution that helps users find their perfect fragrance based on preferences, personality, and occasion using advanced recommendation technology."
        whyMattersText="Finding the perfect fragrance is a personal journey that requires understanding of notes, preferences, and occasions. This technology makes it easier with intelligent recommendations."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Recommendations",
            description: "Advanced artificial intelligence analyzes preferences to suggest perfect fragrances"
          },
          {
            title: "Personalized Matching",
            description: "Customized fragrance matching based on personality and lifestyle preferences"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Occasion-Based Suggestions",
            description: "Intelligent recommendations for different occasions and settings"
          },
          {
            title: "Fragrance Education",
            description: "Learn about different notes, families, and fragrance characteristics"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Perfume Assistant" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
