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
      <TechHero techName="Makeup Assistant" title="Immersive, high-converting online makeup guidance" description="Give your customers the power to master makeup techniques digitally with precision and ease, no physical practice required" />
      <TechOverview 
        techName="Makeup Assistant"
        whatIsText="An intelligent AI-powered solution that provides personalized makeup guidance, tutorials, and recommendations to help users master makeup techniques and create stunning looks with confidence."
        whyMattersText="Makeup can be intimidating for beginners, and finding the right techniques and products is challenging. This technology makes professional makeup guidance accessible to everyone, helping users learn and improve their skills at their own pace."
        imageUrl="/images/hub/4.png"
        dict={defaultTechLaunchDict}
        locale="en"
      />
      <TechFeatures 
        leftColumnFeatures={[
          {
            title: "AI-Powered Guidance",
            description: "Intelligent recommendations based on facial features, skin tone, and personal preferences"
          },
          {
            title: "Step-by-Step Tutorials",
            description: "Detailed makeup tutorials with real-time guidance and technique demonstrations"
          }
        ]}
        rightColumnFeatures={[
          {
            title: "Personalized Recommendations",
            description: "Customized product suggestions and color matching for individual needs"
          },
          {
            title: "Skill Development",
            description: "Progressive learning system to improve makeup skills over time"
          }
        ]}
        dict={defaultTechLaunchDict}
      />
      <TechBenefits image="/images/hub/4.png" />
      <TechCTA techName="Makeup Assistant" dict={defaultTechLaunchDict} locale="en" />
      <TechLaunchSection dict={defaultTechLaunchDict} locale="en" />
        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}
