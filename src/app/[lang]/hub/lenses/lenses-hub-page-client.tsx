"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import HubBuildForLenses from "@/components/templates/hub-build-for-lenses";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import SuiteCarousel from "@/components/templates/suite-carousel";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface LensesHubPageClientProps {
  dict: {
    lensesHub: {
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

const LensesHubPageClient = ({ dict, locale }: LensesHubPageClientProps) => {
  const isRTL = locale === 'ar';

  const slides = [
    {
      key: "lenses",
      title: locale === "ar" ? "تجربة العدسات الافتراضية" : "Lenses VTO",
      subtitle: locale === "ar" ? "شاهد. جرّب. أكمِل إطلالتك" : "See. Try. Perfect Your Look",
      description:
        locale === "ar"
          ? "اسمح للمستخدمين بتجربة العدسات اللاصقة افتراضياً بألوان وأنماط مختلفة فوراً\n\nالمميزات:\n• رسم قزحية العين ومحاذاة البؤبؤ بدقة واقعية\n• معاينة فورية لألوان وتأثيرات العدسات المتعددة\n• لا حاجة لتطبيق، التجربة بالكامل عبر المتصفح\n• يدعم العدسات اليومية والتجميلية"
          : "Let users virtually try on contact lenses in different colors and styles instantly\n\nFeatures:\n• Realistic iris mapping and pupil alignment\n• Instant preview of multiple lens colors and effec\n• No app required, fully browser-based\n• Supports both daily wear and cosmetic lenses",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6c016c3f38d5520538871e8f2b61519384b4e3d?width=497",
      link: '/tech/lenses',
    }
  ];

  return (
    <div className={`min-h-screen bg-nova-dark text-white relative`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        dict={dict}
        locale={locale}
        hubName={dict.lensesHub.hubName}
        title={dict.lensesHub.title}
        subtitle={dict.lensesHub.subtitle}
      />

      <HubWhyChoose dict={dict} locale={locale}/>

      <SuiteCarousel dict={dict} locale={locale} slidesProp={slides} />

      <HubBuildForLenses dict={dict} locale={locale}/>

      {/* Statistics Section */}
      <HubStatistic dict={dict} locale={locale}/>

      {/* Background Gradient Overlays */}
      <SuiteReadyToLaunch
        dict={dict}
        locale={locale}
      />
      <WhatBrandsSay dict={dict} locale={locale}/>

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LensesHubPageClient;
