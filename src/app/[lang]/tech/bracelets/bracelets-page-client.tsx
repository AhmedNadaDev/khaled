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

interface BraceletsPageClientProps {
  dict: any;
  locale: string;
}

const BraceletsPageClient = ({ dict, locale }: BraceletsPageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`min-h-screen bg-nova-dark text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict}/>
      </div>
      <SuiteHero
        suiteName={dict.bracelets?.hero?.suiteName || "Bracelets VTO"}
        title={dict.bracelets?.hero?.title || "Try On Bracelets With Perfect Fit And Style"}
        description={dict.bracelets?.hero?.description || "Transform your jewelry shopping with AI-powered Bracelets VTO technology. Let users experiment with different bracelet styles, sizes, and materials to find their perfect match with ultra-realistic results."}
        image="/images/hub/Frame 1984077296.png"
        dict={dict}
      />
      <TechOverview
        techName={techOverviewData[locale]?.bracelets?.techName ?? techOverviewData.en?.bracelets?.techName ?? "Bracelets"}
        whatIsText={techOverviewData[locale]?.bracelets?.whatIsText ?? techOverviewData.en?.bracelets?.whatIsText ?? ""}
        whyMattersText={techOverviewData[locale]?.bracelets?.whyMattersText ?? techOverviewData.en?.bracelets?.whyMattersText ?? ""}
        imageUrl={techOverviewData[locale]?.bracelets?.imageUrl ?? techOverviewData.en?.bracelets?.imageUrl ?? ""}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={techFeaturesData[locale]?.bracelets?.leftColumnFeatures ?? techFeaturesData.en?.bracelets?.leftColumnFeatures ?? []}
        rightColumnFeatures={techFeaturesData[locale]?.bracelets?.rightColumnFeatures ?? techFeaturesData.en?.bracelets?.rightColumnFeatures ?? []}
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/hub/4.png" />
      <TechCTA techName={dict.bracelets.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BraceletsPageClient;
