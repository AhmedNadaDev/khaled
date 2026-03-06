"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites from "@/components/templates/hub-suites";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface NailsPageClientProps {
  dict: {
    nailsHub: {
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
    hubSuitesNails?: {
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
    nailsHub?: {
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

const NailsPageClient = ({ dict, locale }: NailsPageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "nailPolish",
      title: isRTL ? "تجربة طلاء الأظافر الافتراضية" : "Nail Polish VTO",
      subtitle: isRTL
        ? "لون. جرب. أتقن مظهر أظافرك."
        : "Color. Try. Perfect Your Nails.",
      description: isRTL
        ? "دع المستخدمين يجربون مجموعة واسعة من درجات طلاء الأظافر واللمسات النهائية افتراضياً في الوقت الفعلي"
        : "Let users virtually try on a wide variety of nail polish shades and finishes in real time",
      image: "/images/nail-polish.gif",
      link: "/hub/nails/nail-polish",
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي اليدين مع تقسيم ذكي لأطراف الأصابع",
            "يطبق ألوان الطلاء بسلاسة عبر الأظافر",
            "يتكيف مع لون البشرة، ظروف الإضاءة، ووضعيات اليد",
            "يعمل عبر الكاميرا المباشرة أو الصور/الفيديوهات المحملة",
          ]
        : [
            "AI detects hands with smart fingertip segmentation",
            "Applies polish colors seamlessly across nails",
            "Adapts to skin tone, lighting conditions, and hand positions",
            "Works via live camera or uploaded photos/videos",
          ],
    },
    {
      key: "pressOnNails",
      title: isRTL ? "تجربة الأظافر التركيب الافتراضية" : "Press-On Nails VTO",
      subtitle: isRTL
        ? "أناقة فورية. ملاءمة مثالية. في كل مرة."
        : "Instant Style. Perfect Fit. Every Time.",
      description: isRTL
        ? "دع المستخدمين يجربون افتراضياً أنماط الأظافر التركيب المصممة مسبقاً، مما يساعدهم على رؤية كيف يبدو كل تصميم على أيديهم"
        : "Let users virtually try on pre-designed press-on nail styles, helping them see how each design looks on their hands",
      image: "/images/press-on-nails.gif",
      link: "/hub/nails/press-on-nails",
      howItWorks: isRTL
        ? [
            "يتتبع الذكاء الاصطناعي حركات اليد والأصابع بدقة",
            "يضع تصاميم الأظافر التركيب في الوقت الفعلي",
            "يعمل بسلاسة مع الكاميرا المباشرة أو صور/فيديوهات اليد المحملة",
          ]
        : [
            "AI tracks hand and finger positions with precision",
            "Overlays press-on nail designs in real time",
            "Works seamlessly with live camera or uploaded hand photos/videos",
          ],
    },
  ];
  return (
    <div className={`bg-nova-dark relative min-h-screen text-white`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        hubName={dict.nailsHub.hubName}
        title={dict.nailsHub.title}
        subtitle={dict.nailsHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <SuiteCarousel
        slidesProp={slides}
        title={
          isRTL
            ? "اكتشف مركز الأظافر الكامل"
            : "Discover the Complete Nails Hub"
        }
        description={
          isRTL
            ? "اسمح للعملاء بتصور درجات طلاء الأظافر المختلفة والمجموعات المصممة مسبقاً مباشرة على أيديهم"
            : "Allow customers to visualize different nail shades and pre-designed sets directly on their hands"
        }
        dict={dict}
        locale={locale}
      />

      <MakeupKeyFeatures
        dict={{
          ...dict,
          makeupHub: dict.nailsHub,
        }}
        locale={locale}
        mainImages={{
          left: "/images/nails-left.png",
          right: "/images/nails-right.png",
          center: "/images/nails-center.png",
        }}
      />

      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        imageSrc="/images/nails-build.png"
      />

      {/* Statistics Section */}
      <HubStatistic dict={dict} locale={locale} />

      <TechLaunchSection dict={dict} locale={locale} />

      <Footer dict={dict} />
    </div>
  );
};

export default NailsPageClient;
