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
      <TechHero techName="Face Match" title="Immersive, high-converting online face matching experience" description="Give your customers the power to match their perfect face digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Face Match"
        whatIsText="An intelligent solution that matches facial features with compatible styles and products using AI technology for perfect style and beauty matching."
        whyMattersText="Matching facial features with compatible styles ensures flattering results. This technology takes the guesswork out of styling decisions."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Facial Matching",
            description: "Advanced artificial intelligence matches facial features with compatible styles"
          },
          {
            title: "Style Compatibility",
            description: "Intelligent analysis of which styles work best with your facial features"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Product Recommendations",
            description: "Personalized product suggestions based on your facial characteristics"
          },
          {
            title: "Confidence Building",
            description: "Build confidence in your style choices with intelligent guidance"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Face Match" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}