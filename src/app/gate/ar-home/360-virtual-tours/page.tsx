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
      <TechHero techName="360 Virtual Tours" title="Immersive, high-converting online virtual tour experience" description="Give your customers the power to explore spaces in 360° digitally with precision and ease, no physical visits required" />
      <TechOverview 
        techName="360 Virtual Tours"
        whatIsText="An intelligent solution that creates immersive 360-degree virtual tours of spaces, providing realistic and interactive experiences using advanced virtual reality technology."
        whyMattersText="Immersive virtual experiences help users make informed decisions about spaces and products. This technology provides realistic previews for better decision making."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "360° Immersive Experience",
            description: "Complete 360-degree virtual tours that provide immersive experiences"
          },
          {
            title: "Interactive Navigation",
            description: "Intuitive navigation through virtual spaces with realistic movement"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Realistic Visualization",
            description: "High-quality visualizations that accurately represent real spaces"
          },
          {
            title: "Multi-Device Support",
            description: "Seamless experience across different devices and platforms"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="360 Virtual Tours" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
