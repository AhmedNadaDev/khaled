"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechHero from "@/components/templates/tech-hero";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechOverview from "@/components/templates/tech-overview";
import { techFeaturesData } from "@/data/tech-features";
import { techOverviewData } from "@/data/tech-overview";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <TechHero techName="AI Skin Simulation" title="Immersive, high-converting online AI skin simulation experience" description="Give your customers the power to simulate their skin digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="AI Skin Simulation"
        whatIsText="An intelligent solution that simulates different skin conditions and treatments using AI technology, helping users visualize potential results before making decisions."
        whyMattersText="Understanding how different treatments will affect your skin is important for making informed decisions. This technology provides realistic previews of potential results."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Simulation",
            description: "Advanced artificial intelligence simulates skin conditions and treatment effects"
          },
          {
            title: "Realistic Visualization",
            description: "High-quality visualizations that accurately represent potential results"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Treatment Preview",
            description: "See how different treatments will affect your skin before making decisions"
          },
          {
            title: "Personalized Results",
            description: "Customized simulations based on your individual skin characteristics"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="AI Skin Simulation" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}