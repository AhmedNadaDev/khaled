"use client";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechHero from "@/components/templates/tech-hero";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { useSmartMirrorContext } from "./smart-mirror-layout-client";

interface SmartMirrorPageClientProps {
  techKey: string;
  techName: string;
  title: string;
  description: string;
}

const SmartMirrorPageClient = ({ techKey, techName, title, description }: SmartMirrorPageClientProps) => {
  const { dict, locale } = useSmartMirrorContext();
  
  // Create dynamic dict object for the specific tech
  const techDict = {
    [techKey]: {
      techName,
      title,
      description
    },
    techHero: dict.techHero,
    techFeatures: dict.techFeatures,
    techBenefits: dict.techBenefits,
    techCTA: dict.techCTA,
    techLaunchSection: dict.techLaunchSection
  };

  return (
    <>
      <TechHero 
        techName={techName}
        title={title}
        description={description}
        dict={techDict}
        locale={locale}
      />
      <TechFeatures dict={techDict} locale={locale} />
      <TechBenefits image="/images/hub/4.png" dict={techDict} locale={locale} />
      <TechCTA techName={techName} dict={techDict} locale={locale} />
      <TechLaunchSection dict={techDict} locale={locale} />
    </>
  );
};

export default SmartMirrorPageClient;
