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
      <TechHero techName="Makeup & Skincare Assistant" title="Immersive, high-converting online beauty guidance" description="Give your customers the power to master both makeup and skincare digitally with precision and ease, no physical consultation required" />
      <TechOverview 
        techName="Makeup and Skincare Assistant"
        whatIsText="An intelligent AI-powered solution that provides comprehensive beauty guidance covering both makeup and skincare recommendations for complete beauty care."
        whyMattersText="Comprehensive beauty guidance requires expertise in both makeup and skincare. This technology provides all-in-one beauty assistance for complete care."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "Comprehensive Beauty Guidance",
            description: "Complete beauty assistance covering both makeup and skincare needs"
          },
          {
            title: "AI-Powered Recommendations",
            description: "Advanced artificial intelligence provides personalized beauty recommendations"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Routines",
            description: "Customized beauty routines tailored to your individual needs"
          },
          {
            title: "Product Integration",
            description: "Seamless integration of makeup and skincare products for best results"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Makeup & Skincare Assistant" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
