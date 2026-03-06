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
      <TechHero techName="Skincare Assistant" title="Immersive, high-converting online skincare guidance" description="Give your customers the power to perfect their skincare routine digitally with precision and ease, no physical consultation required" />
      <TechOverview 
        techName="Skincare Assistant"
        whatIsText="An intelligent AI-powered solution that provides personalized skincare guidance, product recommendations, and routine suggestions based on individual skin type and concerns."
        whyMattersText="Proper skincare is essential for healthy, beautiful skin, but finding the right products and routine can be overwhelming. This technology simplifies the process with personalized guidance."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Analysis",
            description: "Advanced artificial intelligence analyzes skin type and concerns for personalized recommendations"
          },
          {
            title: "Personalized Routines",
            description: "Customized skincare routines tailored to individual needs and preferences"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Product Recommendations",
            description: "Intelligent product suggestions based on skin analysis and personal preferences"
          },
          {
            title: "Progress Tracking",
            description: "Monitor skin improvement and track the effectiveness of your skincare routine"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Skincare Assistant" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
