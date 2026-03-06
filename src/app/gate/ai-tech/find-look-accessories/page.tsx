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
      <TechHero techName="Find Look Accessories" title="Immersive, high-converting online find look accessories experience" description="Give your customers the power to find look accessories digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Find Look Accessories"
        whatIsText="An intelligent solution that helps users find and style accessories that complement their outfits and personal style using AI technology for perfect accessory matching."
        whyMattersText="Accessorizing requires understanding of color coordination, style balance, and personal preferences. This technology simplifies the process."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Accessory Matching",
            description: "Advanced artificial intelligence matches accessories with your outfits"
          },
          {
            title: "Style Coordination",
            description: "Intelligent coordination of accessories with your personal style"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Outfit Enhancement",
            description: "Enhance your outfits with perfectly matched accessories"
          },
          {
            title: "Trend Integration",
            description: "Seamlessly integrate current accessory trends with your style"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Find Look Accessories" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}