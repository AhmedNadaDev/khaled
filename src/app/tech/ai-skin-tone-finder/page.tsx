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
      <TechHero techName="AI Skin Tone Finder" title="Immersive, high-converting online AI skin tone finder experience" description="Give your customers the power to find their skin tone digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="AI Skin Tone Finder"
        whatIsText="An intelligent solution that helps users find their perfect skin tone match using advanced AI technology, providing accurate color matching for makeup and skincare products."
        whyMattersText="Finding the right skin tone match is crucial for choosing the perfect makeup and skincare products. This technology eliminates guesswork and ensures perfect color matching."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Analysis",
            description: "Advanced artificial intelligence analyzes skin tone with professional-grade accuracy"
          },
          {
            title: "Real-time Detection",
            description: "Instant skin tone identification and color matching for immediate results"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Recommendations",
            description: "Customized product suggestions based on individual skin tone analysis"
          },
          {
            title: "Color Matching",
            description: "Precise color matching for makeup and skincare products that complement your skin tone"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="AI Skin Tone Finder" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}