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
      <TechHero techName="AR Wall Accent" title="Immersive, high-converting online wall accent shopping" description="Give your customers the power to test wall accents in their space digitally with precision and ease, no physical inventory required" />
      <TechOverview 
        techName="AR Wall Accent"
        whatIsText="An intelligent AR solution that allows users to visualize wall accents and decorative elements in their space with realistic placement and sizing using advanced augmented reality technology."
        whyMattersText="Visualizing wall accents before purchasing prevents costly mistakes and ensures the perfect fit for your space. This technology provides realistic previews."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AR Visualization",
            description: "Realistic augmented reality visualization of wall accents in your space"
          },
          {
            title: "Accurate Sizing",
            description: "Precise measurements and scaling for perfect wall accent placement"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Multiple Options",
            description: "Try different wall accent styles and colors to find the perfect match"
          },
          {
            title: "Space Planning",
            description: "Plan and arrange wall accents for optimal visual impact and balance"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="AR Wall Accent" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
