"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites from "@/components/templates/hub-suites";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LensesPageClientProps {
  dict: {
    lensesHub: {
      title: string;
      subtitle: string;
      hubName: string;
      whyChoose: {
        title: string;
        description: string;
        items: Array<{ title: string; description: string }>;
      };
      buildFor: {
        title: string;
        description: string;
        items: Array<{ title: string; description: string }>;
      };
      statistics: {
        title: string;
        items: Array<{ number: string; label: string }>;
      };
    };
    hubWhyChoose?: {
      title: string;
      cards: Array<{
        id: number;
        title: string;
        description: string;
        gradient: string;
        border: string;
        bg: string;
        glow: string;
      }>;
    };
    hubStatistic?: {
      title: string;
      statistics: Array<{
        percentage: string;
        title: string;
        description: string;
      }>;
    };
    hubSuites?: {
      title: string;
      description: string;
      buttons: {
        explore: string;
        plansAndPrices: string;
        tryDemo: string;
      };
      suites: Array<{
        id: number;
        title: string;
        description: string;
      }>;
    };
    hubSuitesLenses?: {
      title: string;
      description: string;
      buttons: {
        explore: string;
        plansAndPrices: string;
        tryDemo: string;
      };
      suites: Array<{
        id: number;
        title: string;
        description: string;
      }>;
    };
    hubBuildForMakeup?: {
      title: string;
      cards: Array<{
        id: number;
        title: string;
        description: string;
        color: string;
      }>;
    };
    hubHero?: {
      hubText: string;
      plansAndPrices: string;
      tryDemo: string;
    };
    lensesHub?: {
      whatIsMakeup?: {
        title: string;
        description: string;
      };
      makeupKeyFeatures?: {
        badge: string;
        title: string;
        features: Array<{
          title: string;
          description: string;
        }>;
      };
    };
    suiteReadyToLaunch?: {
      title: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      getWebSDK: string;
      getMobileSDK: string;
    };
    auroraPlatforms?: {
      title: string;
      subtitle: string;
      description: string;
      sdkOptions: {
        website: {
          title: string;
        };
        mobile: {
          title: string;
        };
      };
      platforms: Array<{
        name: string;
        logo: string;
      }>;
    };
    whatBrandsSay?: {
      title: string;
      description: string;
      testimonials: Array<{
        id: number;
        brand: string;
        quote: string;
        gradient: string;
      }>;
    };
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      launchGates: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchHubs: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchTechnologies: {
        title: string;
        description: string;
        buttonText: string;
      };
      supportedPlatforms: string;
      bestOffer: string;
    };
  };
  locale: string;
}

const LensesPageClient = ({ dict, locale }: LensesPageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "eyeColor",
      title: isRTL ? "تجربة لون العيون الافتراضية" : "Eye Color VTO",
      subtitle: isRTL
        ? "جرب ألوان العيون بدقة مثالية"
        : "Try On Eye Colors With Perfect Precision",
      description: isRTL
        ? "غيّر تجربة تسوق العدسات باستخدام تقنية تجربة لون العيون الافتراضية. دع المستخدمين يجربون ألوان وتأثيرات مختلفة للعدسات للعثور على ما يناسبهم تماماً بنتائج واقعية للغاية."
        : "Transform your lens shopping with AI-powered Eye Color VTO technology. Let users experiment with different lens colors and effects to find their perfect match with ultra-realistic results.",
      image: "/images/lenses-hub.gif",
      link: "/hub/lenses/eye-color",
      howItWorks: isRTL
        ? [
            "تخطيط واقعي للقزحية ومحاذاة دقيقة للبؤبؤ",
            "معاينة فورية لألوان عدسات وتأثيرات متعددة",
            "يدعم العدسات اليومية والتجميلية",
          ]
        : [
            "Realistic iris mapping and pupil alignment",
            "Instant preview of multiple lens colors and effects",
            "Supports both daily wear and cosmetic lenses",
          ],
    },
  ];

  return (
    <div className={`bg-nova-dark relative min-h-screen text-white`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} />
      </div>

      {/* Hero Section */}
      <HubHero
        hubImgPath="/images/lenses-hub.gif"
        hubName={dict.lensesHub.hubName}
        title={dict.lensesHub.title}
        subtitle={dict.lensesHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <SuiteCarousel
        slidesProp={slides}
        title={dict.makeupSuites.lipSuite.carouselTitle}
        description={dict.makeupSuites.lipSuite.carouselDescription}
        dict={dict}
        locale={locale}
      />

      <HubWhatIsMakeup
        dict={{
          ...dict,
          makeupHub: dict.lensesHub,
        }}
        locale={locale}
        imageSrc="/images/hub/lense-hub.png"
        title={isRTL ? "ما هو مركز العدسات؟" : "What is Lenses Hub?"}
        description={
          isRTL
            ? "يعد مركز العدسات تجربة افتراضية شاملة للعدسات مدعومة بالواقع المعزز والذكاء الاصطناعي المتقدم. يعيد تعريف كيفية اكتشاف المستخدمين للعدسات اللاصقة وتجربتها واختيارها من خلال تقديم معاينات واقعية للغاية في الوقت الفعلي مباشرة عبر المتصفح، دون الحاجة إلى تطبيق. يساعد مركز العدسات العلامات التجارية وتجار التجزئة والمؤثرين على تقديم تجارب غامرة تبني الثقة وتعزز المشاركة وتزيد من معدلات التحويل."
            : "Lenses Hub is an all-in-one Virtual Lenses Experience powered by advanced AR and AI. It redefines how users discover, try, and choose contact lenses by offering hyper-realistic, real-time previews directly through the browser, no app required. Lenses Hub helps brands, retailers, and influencers deliver immersive try-on experiences that build confidence, boost engagement, and drive higher conversions"
        }
      />

      <MakeupKeyFeatures
        title={
          isRTL
            ? "لماذا يعد مركز العدسات الحل الأمثل لعلامتك التجارية؟"
            : "Why Lenses Hub Works for Your Brand?"
        }
        items={
          isRTL
            ? [
                {
                  title: "تجربة آمنة وصحية",
                  description:
                    "يستبدل العينات التجريبية في المتجر بحل رقمي بالكامل وخالٍ من المخاطر يحمي صحة العملاء",
                },
                {
                  title: "وصول سلس",
                  description:
                    "يمكن للعملاء تجربة العدسات فوراً عبر أي متصفح لتجربة سلسة دون الحاجة لتطبيقات",
                },
                {
                  title: "معاينات واقعية للغاية",
                  description:
                    "أظهر للعملاء بالضبط كيف ستبدو العدسات في الواقع مع تصور دقيق للغاية وألوان حقيقية بتقنية الواقع المعزز",
                },
              ]
            : [
                {
                  title: "Safe & Hygienic Testing",
                  description:
                    "Replaces in-store testers with a fully digital, risk-free solution that protects customer health",
                },
                {
                  title: "Frictionless Access",
                  description:
                    "Customers can try lenses instantly through any browser for a seamless experience",
                },
                {
                  title: "Hyper-Realistic Previews",
                  description:
                    "Show customers exactly how lenses will look in real life with true-to-color, ultra-precise AR visualization",
                },
              ]
        }
        dict={{
          ...dict,
          makeupHub: dict.lensesHub,
        }}
        locale={locale}
        mainImages={{
          center: "/images/hub/lense-center.png",
          left: "/images/hub/lense-left.png",
          right: "/images/hub/lense-right.png",
        }}
      />

      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        imageSrc="/images/hub/lense.png"
      />

      {/* Statistics Section */}
      <HubStatistic dict={dict} locale={locale} />

      {/* Background Gradient Overlays */}
      {/* <SuiteReadyToLaunch
            dict={dict}
            locale={locale}
          />
          <AuroraPlatforms
            dict={dict}
            locale={locale}
          />
          <WhatBrandsSay
            dict={dict}
            locale={locale}
          /> */}

      <TechLaunchSection dict={dict} locale={locale} />

      <Footer dict={dict} />
    </div>
  );
};

export default LensesPageClient;
