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

interface HatsPageClientProps {
  dict: any;
  locale: string;
}

const HatsPageClient = ({ dict, locale }: HatsPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.hats?.hero?.suiteName || "Hats VTO"}
        title={dict.hats?.hero?.title || "Try On Hats With Perfect Style And Fit"}
        description={dict.hats?.hero?.description || "Transform your headwear shopping with AI-powered Hats VTO technology. Let users experiment with different hat styles, sizes, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.hats?.techName ?? techOverviewData.en?.hats?.techName ?? "Hats"}
        whatIsText={techOverviewData[locale]?.hats?.whatIsText ?? techOverviewData.en?.hats?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.hats?.whyMattersText ?? techOverviewData.en?.hats?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.hats?.imageUrl ?? techOverviewData.en?.hats?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.hats?.leftColumnFeatures ?? techFeaturesData.en?.hats?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.hats?.rightColumnFeatures ?? techFeaturesData.en?.hats?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.hats.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HatsPageClient;
