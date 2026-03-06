"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import SuiteHero from "@/components/templates/suite-hero";
import TechOverview from "@/components/templates/tech-overview";
import { techFeaturesData } from "@/data/tech-features";
import { techOverviewData } from "@/data/tech-overview";

interface GlassesPageClientProps {
  dict: any;
  locale: string;
}

const GlassesPageClient = ({ dict, locale }: GlassesPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.glasses?.hero?.suiteName || "Glasses VTO"}
        title={dict.glasses?.hero?.title || "Find Your Perfect Frame Match Instantly"}
        description={dict.glasses?.hero?.description || "Transform your eyewear shopping with AI-powered Glasses VTO technology. Let users experiment with different frame styles, shapes, and colors to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.glasses?.techName ?? techOverviewData.en?.glasses?.techName ?? "Glasses"}
        whatIsText={techOverviewData[locale]?.glasses?.whatIsText ?? techOverviewData.en?.glasses?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.glasses?.whyMattersText ?? techOverviewData.en?.glasses?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.glasses?.imageUrl ?? techOverviewData.en?.glasses?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.glasses?.leftColumnFeatures ?? techFeaturesData.en?.glasses?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.glasses?.rightColumnFeatures ?? techFeaturesData.en?.glasses?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.glasses.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default GlassesPageClient;
