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
      <TechHero techName="AR Decor" title="Immersive, high-converting online decor shopping" description="Give your customers the power to place decor items in their space digitally with precision and ease, no physical inventory required" />
      <TechOverview 
        techName="AR Decor"
        whatIsText="An intelligent AR solution that enables users to virtually place and arrange decorative items in their space with accurate positioning and scale using advanced augmented reality technology."
        whyMattersText="Arranging decorative items requires spatial awareness and design sense. This technology helps users create beautiful, balanced spaces with confidence."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AR Placement",
            description: "Realistic augmented reality placement of decorative items in your space"
          },
          {
            title: "Design Visualization",
            description: "See how decorative items work together to create cohesive design schemes"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Style Coordination",
            description: "Coordinate different decorative styles and colors for harmonious results"
          },
          {
            title: "Space Optimization",
            description: "Optimize space usage and visual balance with intelligent arrangement suggestions"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="AR Decor" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
