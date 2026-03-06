"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubSuites, {
  type SuiteConfigMap,
} from "@/components/templates/hub-suites";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import GradientButton from "@/components/button/gradient-button";

const MAKEUP_CONFIG: SuiteConfigMap = {
  1: {
    image: "/images/hub/lip-suite.jpg",
    path: "/hub/makeup/lip-suite",
  },
  2: { image: "/images/hub/eye-suite.jpg", path: "/hub/makeup/eye-suite" },
  3: { image: "/images/hub/face-suite.jpg", path: "/hub/makeup/face-suite" },
};

interface MakeupPageClientProps {
  dict: {
    makeupHub: {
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
        // Updated this to string[] to match your HubSuites component mapping
        description: string[];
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
  };
  locale: string;
}

const MakeupPageClient = ({ dict, locale }: MakeupPageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div className={`bg-nova-dark relative min-h-screen text-white`}>
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        video="/videos/makeup-hub.mp4"
        hubName={dict.makeupHub.hubName}
        title={dict.makeupHub.title}
        subtitle={dict.makeupHub.subtitle}
        dict={dict}
        locale={locale}
      />

      <HubWhatIsMakeup dict={dict} locale={locale} />

      {/* Product Suites Section */}
      <HubSuites
        data={dict.hubSuites}
        locale={locale}
        suiteConfig={MAKEUP_CONFIG}
      />
      
      <MakeupKeyFeatures
        mainImages={{
          center: {
            src: "/images/hub/Image.png",
            width: "476px",
            height: "306px",
            top: "100px",
          },
          left: {
            src: "/images/hub/Image-2.png",
            width: "367px",
            height: "236px",
            bottom: "30px",
            left: "-50px",
          },
          right: {
            src: "/images/hub/Image-1.png",
            width: "367px",
            height: "287px",
            top: "280px",
            right: "-100px",
          },
        }}
        dict={dict}
        locale={locale}
      />

      <HubBuildForMakeup
        locale={locale}
        title={
          isRTL
            ? "صُممت لقادة الجمال الرقمي"
            : "Built For Digital Beauty Leaders"
        }
        subtitle={
          isRTL
            ? "تمكين العلامات التجارية وتجار التجزئة والمبدعين من إعادة تصور تجربة مستحضرات التجميل."
            : "Empowering brands, retailers, and creators to reimagine beauty try-ons."
        }
        cards={
          isRTL
            ? [
                {
                  title: "تجار مستحضرات التجميل",
                  description:
                    "تقديم تجربة تفاعلية غامرة لتجربة المكياج تزيد من تفاعل العملاء وتعزز المبيعات عبر الإنترنت.",
                },
                {
                  title: "أصحاب العلامات التجارية",
                  description:
                    "تعزيز التسوق عبر الإنترنت وفي المتجر بمحاكاة واقعية للمكياج، مما يساعد العملاء على اتخاذ قرارات شراء واثقة.",
                },
                {
                  title: "منصات التجارة الإلكترونية",
                  description:
                    "تقليل مرتجعات المنتجات وزيادة حجم سلة التسوق بفضل نتائج التجربة الافتراضية الدقيقة التي تعكس الواقع.",
                },
                {
                  title: "فنانو المكياج والمؤثرون",
                  description:
                    "عرض المنتجات بتجربة مكياج واقعية وقابلة للمشاركة تزيد من التفاعل الاجتماعي وظهور العلامة التجارية.",
                },
              ]
            : [
                {
                  title: "Cosmetic Retailers",
                  description:
                    "Deliver an immersive, interactive makeup try-on experience that increases customer engagement and boosts online sales.",
                },
                {
                  title: "Beauty Brand Owners",
                  description:
                    "Enhance both online and in-store shopping with real-time makeup simulations, helping customers make confident purchase decisions.",
                },
                {
                  title: "E-commerce Platforms",
                  description:
                    "Reduce product returns and increase basket size with accurate virtual try-on results that reflect real-life looks.",
                },
                {
                  title: "Makeup Artists & Influencers",
                  description:
                    "Showcase products with realistic, shareable makeup try-ons that drive social buzz and brand visibility.",
                },
              ]
        }
      />

      {/* Statistics Section */}
      <HubStatistic
        dict={dict}
        locale={locale}
        data={
          locale === "ar"
            ? {
                title: "الإحصائيات الرئيسية",
                statistics: [
                  {
                    percentage: "30%",
                    title: "زيادة في معدلات التحويل",
                    description: "عند استخدام ميزات التجربة الافتراضية.",
                  },
                  {
                    percentage: "65%",
                    title: "يفضل العملاء التجربة",
                    description: "تجربة المكياج افتراضياً قبل الشراء.",
                  },
                  {
                    percentage: "49%",
                    title: "ثقة أكبر للعملاء",
                    description: "بشأن قرار الشراء بعد التجربة الافتراضية.",
                  },
                ],
              }
            : {
                title: "Key Statistics",
                statistics: [
                  {
                    percentage: "30%",
                    title: "Increase In Conversion Rates",
                    description: "When vto features are used.",
                  },
                  {
                    percentage: "65%",
                    title: "Customers Prefer Trying",
                    description: "Makeup virtually before buying",
                  },
                  {
                    percentage: "49%",
                    title: "Customers Feel More Certain",
                    description: "About their purchase after vto",
                  },
                ],
              }
        }
      />

      <TechLaunchSection
        button={
          <>
            <GradientButton variant="gradient2" className="hidden sm:block">
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
            <GradientButton variant="gradient2" className="sm:hidden" fullWidth={true}>
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </>
        }
        dict={dict}
        locale={locale}
      />

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default MakeupPageClient;
