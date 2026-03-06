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

interface SunGlassesPageClientProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dict: any; // Dictionary type from getDictionary function
  locale: string;
}

export default function SunGlassesPageClient({ dict, locale }: SunGlassesPageClientProps) {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment */}
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero 
        suiteName={dict["sun-glasses"]?.hero?.suiteName || "Sun Glasses VTO"}
        title={dict["sun-glasses"]?.hero?.title || "Try On Sunglasses With Perfect Fit And Style"}
        description={dict["sun-glasses"]?.hero?.description || "Transform your eyewear shopping with AI-powered Sun Glasses VTO technology. Let users experiment with different sunglass styles, shapes, and colors to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview 
        techName={techOverviewData[locale]?.["sun-glasses"]?.techName ?? techOverviewData.en?.["sun-glasses"]?.techName ?? "Sun Glasses"}
        whatIsText={techOverviewData[locale]?.["sun-glasses"]?.whatIsText ?? techOverviewData.en?.["sun-glasses"]?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.["sun-glasses"]?.whyMattersText ?? techOverviewData.en?.["sun-glasses"]?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.["sun-glasses"]?.imageUrl ?? techOverviewData.en?.["sun-glasses"]?.imageUrl ?? ""}
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        dict={dict}
        locale={locale}
      />
      <TechFeatures 
        leftColumnFeatures={techFeaturesData[locale]?.["sun-glasses"]?.leftColumnFeatures ?? techFeaturesData.en?.["sun-glasses"]?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.["sun-glasses"]?.rightColumnFeatures ?? techFeaturesData.en?.["sun-glasses"]?.rightColumnFeatures ?? []}
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        dict={dict}
        locale={locale}
      />
      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment */}
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */}
      <TechCTA techName={dict["sun-glasses"]?.techName ?? "Sun Glasses"} dict={dict} locale={locale} />
      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment */}
      <TechLaunchSection dict={dict} locale={locale} />
      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment */}
      <TechLaunchSection dict={dict} locale={locale} />
      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment */}
      <Footer dict={dict} locale={locale} />
    </div>
  );
}