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
      <TechHero techName="Tiaras" title="A smart way to explore the perfect look, instantly, with no hesitation" description="Transforms tiaras from static images into an interactive, AI-powered and AR-enhanced experience" />
      <TechOverview 
        techName="Tiaras"
        whatIsText="An intelligent solution that allows users to virtually try on 3D tiaras directly on their head, with accurate simulation of size, angle, and fit using live camera, uploaded photo, or video. The technology precisely detects head shape and position for realistic placement."
        whyMattersText="Tiaras are highly visual and personal accessories that are hard to imagine online. This technology removes hesitation by helping users find the right style, size, and fit with confidence, reducing returns and increasing customer satisfaction."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "3D Virtual Try-On",
            description: "Realistic 3D tiaras that fit perfectly on your head with accurate size and positioning"
          },
          {
            title: "AI-Powered Detection",
            description: "Advanced head detection technology for precise tiara placement and fit"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Multiple Viewing Angles",
            description: "View tiaras from all angles to see how they look from every perspective"
          },
          {
            title: "Style Recommendations",
            description: "AI-powered suggestions based on face shape, hair style, and personal preferences"
          }
        ]}
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechBenefits image="/images/hub/4.png" locale="en" />
      <TechCTA techName="Tiaras" dict={defaultTechLaunchDict} locale="en" />
      {/* <SuiteReadyToLaunch /> */}
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
