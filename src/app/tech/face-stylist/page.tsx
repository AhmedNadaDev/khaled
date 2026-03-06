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
      <TechHero techName="Face Stylist" title="Immersive, high-converting online face styling experience" description="Give your customers the power to style their face digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Face Stylist"
        whatIsText="An intelligent solution that provides personalized facial styling and beauty recommendations using AI technology to enhance your natural features and create stunning looks."
        whyMattersText="Facial styling requires understanding of face shape, features, and personal preferences. This technology provides expert-level guidance for beautiful results."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Facial Analysis",
            description: "Advanced artificial intelligence analyzes your facial features and structure"
          },
          {
            title: "Personalized Styling",
            description: "Customized styling recommendations based on your unique facial characteristics"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Feature Enhancement",
            description: "Intelligent suggestions to enhance your best features and minimize concerns"
          },
          {
            title: "Style Versatility",
            description: "Versatile styling options for different occasions and personal preferences"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Face Stylist" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}