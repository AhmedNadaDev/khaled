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
      <TechHero techName="Face Aroma" title="Immersive, high-converting online face aroma discovery" description="Give your customers the power to find their perfect face aroma digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Face Aroma"
        whatIsText="AI-powered face aroma analysis technology that analyzes facial features to recommend perfect fragrances"
        whyMattersText="Find the perfect fragrance that complements your facial features and enhances your natural beauty"
        imageUrl="https://api.builder.io/api/v1/image/assets/TEMP/face-aroma-demo?width=600&height=400"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Aroma Analysis",
            description: "Advanced artificial intelligence analyzes facial features for fragrance recommendations"
          },
          {
            title: "Fragrance Matching",
            description: "Intelligent matching of fragrances to complement your facial features"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Recommendations",
            description: "Customized fragrance suggestions based on your individual characteristics"
          },
          {
            title: "Scent Discovery",
            description: "Discover new fragrances that enhance your natural beauty and style"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Face Aroma" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
