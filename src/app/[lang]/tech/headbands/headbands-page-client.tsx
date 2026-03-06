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

interface HeadbandsPageClientProps {
  dict: any;
  locale: string;
}

const HeadbandsPageClient = ({ dict, locale }: HeadbandsPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.headbands?.hero?.suiteName || "Headbands VTO"}
        title={dict.headbands?.hero?.title || "Style Your Hair With Perfect Headbands"}
        description={dict.headbands?.hero?.description || "Transform your hair accessory shopping with AI-powered Headbands VTO technology. Let users experiment with different headband styles, colors, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.headbands?.techName ?? techOverviewData.en?.headbands?.techName ?? "Headbands"}
        whatIsText={techOverviewData[locale]?.headbands?.whatIsText ?? techOverviewData.en?.headbands?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.headbands?.whyMattersText ?? techOverviewData.en?.headbands?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.headbands?.imageUrl ?? techOverviewData.en?.headbands?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.headbands?.leftColumnFeatures ?? techFeaturesData.en?.headbands?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.headbands?.rightColumnFeatures ?? techFeaturesData.en?.headbands?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.headbands.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HeadbandsPageClient;
