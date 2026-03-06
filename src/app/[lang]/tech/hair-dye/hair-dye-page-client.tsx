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

interface HairDyePageClientProps {
  dict: any;
  locale: string;
}

const HairDyePageClient = ({ dict, locale }: HairDyePageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict["hair-dye"]?.hero?.suiteName || "Hair Dye VTO"}
        title={dict["hair-dye"]?.hero?.title || "Try On Hair Colors With Perfect Results"}
        description={dict["hair-dye"]?.hero?.description || "Transform your hair color shopping with AI-powered Hair Dye VTO technology. Let users experiment with different hair colors, shades, and styles to find their perfect look with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.["hair-dye"]?.techName ?? techOverviewData.en?.["hair-dye"]?.techName ?? "Hair Dye"}
        whatIsText={techOverviewData[locale]?.["hair-dye"]?.whatIsText ?? techOverviewData.en?.["hair-dye"]?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.["hair-dye"]?.whyMattersText ?? techOverviewData.en?.["hair-dye"]?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.["hair-dye"]?.imageUrl ?? techOverviewData.en?.["hair-dye"]?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.["hair-dye"]?.leftColumnFeatures ?? techFeaturesData.en?.["hair-dye"]?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.["hair-dye"]?.rightColumnFeatures ?? techFeaturesData.en?.["hair-dye"]?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict["hair-dye"].techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HairDyePageClient;
