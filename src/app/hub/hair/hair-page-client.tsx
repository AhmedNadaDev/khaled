"use client";

import AuroraPlatforms from "@/components/templates/aurora-platforms";
import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites from "@/components/templates/hub-suites";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import HubWhyChoose from "@/components/templates/hub-why-choose";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteReadyToLaunch from "@/components/templates/suite-ready-to-launch";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import WhatBrandsSay from "@/components/templates/what-brands-say";

interface HairPageClientProps {
  dict: {
    hairHub: {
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
    hubSuitesHair?: {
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
    hairHub?: {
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

const HairPageClient = ({ dict, locale }: HairPageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "hair",
      title: isRTL ? "تجربة صبغة الشعر الافتراضية" : "Hair Dye VTO",
      subtitle: isRTL
        ? "أحدث ثورة في تجربة لون الشعر مع تقنية التجربة الافتراضية"
        : "Revolutionize Hair Color Trial With VTO",
      description: isRTL
        ? "دع المستخدمين يعاينون درجات صبغات الشعر المتنوعة لرؤية تأثير كل لون على مظهرهم."
        : "Let users preview diverse hair dye shades to see each color’s impact on their look",
      image: "/images/hub/hair.gif",
      link: "/hub/hair/hair-dye",
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي الشعر ويحدده بدقة مع عرض ذكي",
            "يطبق الظلال والتدرجات اللونية بسلاسة لمظهر طبيعي",
            "يتكيف تلقائياً مع شكل الوجه وظروف الإضاءة ولون البشرة",
            "يعمل عبر الكاميرا المباشرة أو الصور المحملة أو الفيديو",
          ]
        : [
            "AI detects and segments hair with smart adaptive rendering",
            "Applies shades and gradients seamlessly for a natural look",
            "Auto-adjusts to face shape, lighting conditions, and skin tone",
            "Works with live camera or uploaded selfies/videos",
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
        hubImgPath="/images/hub/hair.gif"
        hubName={dict.hairHub.hubName}
        title={dict.hairHub.title}
        subtitle={dict.hairHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <HubWhatIsMakeup
        dict={{
          ...dict,
          makeupHub: dict.hairHub,
        }}
        locale={locale}
        imageSrc="/images/hub/hair-hub.png"
      />

      <SuiteCarousel
        slidesProp={slides}
        title={
          isRTL
            ? "تحولات الشعر، أصبحت افتراضية"
            : "Hair Transformations, Made Virtual"
        }
        description={
          isRTL
            ? "عزز ثقة عملائك بتحولات الشعر في الوقت الفعلي"
            : "Boost your customers confidence with real-time hair transformations."
        }
        dict={dict}
        locale={locale}
      />

      <MakeupKeyFeatures
        dict={{
          ...dict,
          makeupHub: dict.hairHub,
        }}
        locale={locale}
        mainImages={{
          left: "/images/hub/hair-left.png",
          right: "/images/hub/hair-right.png",
          center: "/images/hub/hair-center.png",
        }}
      />

      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        imageSrc="/images/hub/hair.png"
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

export default HairPageClient;
