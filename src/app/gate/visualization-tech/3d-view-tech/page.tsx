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
      <TechHero techName="3D View Tech" title="Immersive, high-converting online 3D product viewing" description="Give your customers the power to view products in 3D with precision and ease, no physical samples required" />
      <TechOverview 
        techName="3D View Tech"
        whatIsText="AI-powered 3D visualization technology that creates realistic product models for immersive viewing experiences"
        whyMattersText="Provide customers with detailed 3D product views that enhance understanding and boost purchase confidence"
        imageUrl="https://api.builder.io/api/v1/image/assets/TEMP/3d-view-tech-demo?width=600&height=400"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "3D Visualization",
            description: "Advanced 3D technology creates realistic product models for immersive viewing"
          },
          {
            title: "Interactive Controls",
            description: "Intuitive controls allow customers to rotate, zoom, and explore products in detail"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Realistic Rendering",
            description: "High-quality rendering that accurately represents product details and materials"
          },
          {
            title: "Multi-Device Support",
            description: "Seamless 3D viewing experience across different devices and platforms"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="3D View Tech" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}