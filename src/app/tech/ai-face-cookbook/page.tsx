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
      <TechHero techName="AI Face Cookbook" title="Immersive, high-converting online face cookbook creation" description="Give your customers the power to create their perfect face cookbook digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="AI Face Cookbook"
        whatIsText="AI-powered face cookbook technology that creates personalized beauty recipes and tutorials"
        whyMattersText="Create the perfect beauty routine with AI-generated recipes tailored to your face shape and features"
        imageUrl="https://api.builder.io/api/v1/image/assets/TEMP/ai-face-cookbook-demo?width=600&height=400"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Recipes",
            description: "Advanced artificial intelligence creates personalized beauty recipes"
          },
          {
            title: "Face Shape Analysis",
            description: "Intelligent analysis of face shape and features for customized recommendations"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Tutorials",
            description: "Customized beauty tutorials tailored to your individual needs"
          },
          {
            title: "Recipe Management",
            description: "Organize and manage your beauty recipes with intelligent categorization"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="AI Face Cookbook" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}