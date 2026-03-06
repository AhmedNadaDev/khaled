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
      <TechHero techName="Persona Glow" title="Immersive, high-converting online persona glow experience" description="Give your customers the power to achieve their persona glow digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Persona Glow"
        whatIsText="An intelligent solution that enhances natural beauty and creates glowing skin effects using AI-powered image processing technology for stunning results."
        whyMattersText="Achieving a natural glow enhances confidence and beauty. This technology helps users achieve their desired glowing skin effect with ease."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Glow Enhancement",
            description: "Advanced artificial intelligence enhances natural glow and skin radiance"
          },
          {
            title: "Natural Results",
            description: "Realistic glow effects that look natural and enhance your beauty"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Customizable Effects",
            description: "Adjustable glow intensity and style to match your preferences"
          },
          {
            title: "Skin Tone Matching",
            description: "Intelligent matching of glow effects to your specific skin tone"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Persona Glow" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}