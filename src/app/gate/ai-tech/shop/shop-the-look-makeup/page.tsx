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
      <TechHero techName="Shop The Look Makeup" title="Immersive, high-converting online shop the look makeup experience" description="Give your customers the power to shop the look makeup digitally with precision and ease, no physical testing required" />
      <TechOverview 
        techName="Shop The Look Makeup"
        whatIsText="An intelligent solution that allows users to shop for makeup products directly from looks they love using AI-powered recommendations for seamless shopping experiences."
        whyMattersText="Shopping for makeup products from looks you love can be time-consuming and confusing. This technology streamlines the process with intelligent recommendations."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI Look Analysis",
            description: "Advanced artificial intelligence analyzes makeup looks to identify products"
          },
          {
            title: "Direct Shopping",
            description: "Shop directly from looks you love with intelligent product recommendations"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Product Matching",
            description: "Intelligent matching of products to recreate your favorite looks"
          },
          {
            title: "Seamless Experience",
            description: "Smooth shopping experience with integrated product recommendations"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Shop The Look Makeup" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}