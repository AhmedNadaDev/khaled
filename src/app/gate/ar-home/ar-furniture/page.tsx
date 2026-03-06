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
      <TechHero techName="AR Furniture" title="Immersive, high-converting online furniture shopping" description="Give your customers the power to place furniture in their space digitally with precision and ease, no physical inventory required" />
      <TechOverview 
        techName="AR Furniture"
        whatIsText="An intelligent AR solution that allows users to virtually place and arrange furniture in their space with accurate measurements and positioning using advanced augmented reality technology."
        whyMattersText="Furniture placement requires understanding of space, scale, and design principles. This technology helps users create functional, beautiful spaces."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AR Furniture Placement",
            description: "Realistic augmented reality placement of furniture in your space"
          },
          {
            title: "Accurate Measurements",
            description: "Precise measurements and scaling for perfect furniture fit"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Space Planning",
            description: "Intelligent space planning and furniture arrangement suggestions"
          },
          {
            title: "Style Coordination",
            description: "Coordinate different furniture styles and colors for cohesive design"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="AR Furniture" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
