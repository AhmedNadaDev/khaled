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

interface PressOnNailsPageClientProps {
  dict: any;
  locale: string;
}

const PressOnNailsPageClient = ({ dict, locale }: PressOnNailsPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict["press-on-nails"]?.hero?.suiteName || "Press-On Nails VTO"}
        title={dict["press-on-nails"]?.hero?.title || "Try On Press-On Nails With Perfect Fit"}
        description={dict["press-on-nails"]?.hero?.description || "Transform your nail art shopping with AI-powered Press-On Nails VTO technology. Let users experiment with different nail designs, shapes, and styles to find their perfect look with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.["press-on-nails"]?.techName ?? techOverviewData.en?.["press-on-nails"]?.techName ?? "Press-On Nails"}
        whatIsText={techOverviewData[locale]?.["press-on-nails"]?.whatIsText ?? techOverviewData.en?.["press-on-nails"]?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.["press-on-nails"]?.whyMattersText ?? techOverviewData.en?.["press-on-nails"]?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.["press-on-nails"]?.imageUrl ?? techOverviewData.en?.["press-on-nails"]?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.["press-on-nails"]?.leftColumnFeatures ?? techFeaturesData.en?.["press-on-nails"]?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.["press-on-nails"]?.rightColumnFeatures ?? techFeaturesData.en?.["press-on-nails"]?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict["press-on-nails"].techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default PressOnNailsPageClient;
