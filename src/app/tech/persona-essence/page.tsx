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
      <TechHero techName="Persona Essence" title="Immersive, high-converting online persona essence discovery" description="Give your customers the power to find their persona essence digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Persona Essence"
        whatIsText="An intelligent solution that captures and enhances personal essence and unique characteristics using AI technology to highlight your authentic self."
        whyMattersText="Capturing and enhancing personal essence makes individuals feel more confident and authentic. This technology helps highlight unique characteristics."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Essence Analysis",
            description: "Advanced artificial intelligence analyzes and captures your personal essence"
          },
          {
            title: "Character Enhancement",
            description: "Intelligent enhancement of your unique characteristics and personality"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Authentic Expression",
            description: "Express your authentic self with confidence and clarity"
          },
          {
            title: "Personal Branding",
            description: "Build a strong personal brand that reflects your true essence"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Persona Essence" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}