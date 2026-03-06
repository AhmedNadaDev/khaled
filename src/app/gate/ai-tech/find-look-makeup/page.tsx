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
      <TechHero techName="Find Look Makeup" title="Immersive, high-converting online find look makeup experience" description="Give your customers the power to find look makeup digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Find Look Makeup"
        whatIsText="An intelligent solution that helps users discover and create makeup looks that match their style and preferences using AI technology for perfect beauty matching."
        whyMattersText="Discovering new makeup looks that suit your style and features can be challenging. This technology provides personalized recommendations for beautiful results."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Look Discovery",
            description: "Advanced artificial intelligence discovers makeup looks that match your style"
          },
          {
            title: "Personalized Matching",
            description: "Customized makeup recommendations based on your preferences and features"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Style Integration",
            description: "Seamlessly integrate makeup looks with your personal style and preferences"
          },
          {
            title: "Trend Adaptation",
            description: "Adapt current makeup trends to suit your individual style and features"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Find Look Makeup" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}