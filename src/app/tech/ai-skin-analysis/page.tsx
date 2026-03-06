"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechHero from "@/components/templates/tech-hero";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";
import TechOverview from "@/components/templates/tech-overview";
import { techFeaturesData } from "@/data/tech-features";
import { techOverviewData } from "@/data/tech-overview";

export default function Page() {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      <TechHero techName="AI Skin Analysis" title="Immersive, high-converting online AI skin analysis experience" description="Give your customers the power to analyze their skin digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="AI Skin Analysis"
        whatIsText="An intelligent solution that allows users to analyze their skin condition digitally with precision and ease, using advanced AI technology to detect skin issues, provide personalized recommendations, and track skin health over time."
        whyMattersText="Skin analysis is crucial for proper skincare, but traditional methods require expensive consultations. This technology makes professional skin analysis accessible to everyone, helping users understand their skin better and make informed skincare decisions."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Analysis",
            description: "Advanced artificial intelligence analyzes skin condition with professional-grade accuracy"
          },
          {
            title: "Real-time Detection",
            description: "Instant identification of skin issues, texture, and health indicators"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Recommendations",
            description: "Customized skincare advice based on individual skin analysis results"
          },
          {
            title: "Progress Tracking",
            description: "Monitor skin improvement over time with detailed tracking and reports"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="AI Skin Analysis" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}