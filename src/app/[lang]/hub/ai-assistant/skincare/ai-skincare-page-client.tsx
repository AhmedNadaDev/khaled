"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechHeroCenteredWithCTA from "@/components/templates/tech-hero-centered-with-cta";
import TechOverview from "@/components/templates/tech-overview";

interface AISkincarePageClientProps {
  dict: {
    aiAssistantSkincare: {
      title: string;
      subtitle: string;
      hubName: string;
    };
    suiteReadyToLaunch?: {
      title?: string;
      subtitle?: string;
      description?: string;
      webPlatforms?: string;
      mobilePlatforms?: string;
      getWebSDK?: string;
      getMobileSDK?: string;
    };
  };
  locale: string;
}

const AISkincarePageClient = ({ dict, locale }: AISkincarePageClientProps) => {
  const isRTL = locale === 'ar';

  return (
    <div className={`bg-[#000D08] text-nova-text-light`}>
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      {/* Hero Section */}
      <TechHeroCenteredWithCTA
        techName={dict.aiAssistantSkincare.hubName}
        title={dict.aiAssistantSkincare.title}
        description={dict.aiAssistantSkincare.subtitle}
      />
      {/* Overview Section */}
      <TechOverview />
      <TechBenefits />
      <TechCTA techName="Skincare" />
      <SuiteReadyToLaunch
        title={dict.suiteReadyToLaunch?.title}
        subtitle={dict.suiteReadyToLaunch?.subtitle}
        description={dict.suiteReadyToLaunch?.description}
        webPlatforms={dict.suiteReadyToLaunch?.webPlatforms}
        mobilePlatforms={dict.suiteReadyToLaunch?.mobilePlatforms}
        getWebSDK={dict.suiteReadyToLaunch?.getWebSDK}
        getMobileSDK={dict.suiteReadyToLaunch?.getMobileSDK}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default AISkincarePageClient;
