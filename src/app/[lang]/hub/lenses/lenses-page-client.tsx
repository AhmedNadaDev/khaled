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
import type { SuiteCarouselSlide } from "@/components/templates/suite-carousel";
import SuiteCarousel from "@/components/templates/suite-carousel";

interface LensesHubPageClientProps {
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
    accessoriesHub?: {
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
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      contactUsButton: string;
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

const LensesHubPageClient = ({ dict, locale }: LensesHubPageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "eye-color",
      title: isRTL ? "تجربة لون العيون" : "Eye Color VTO", //
      subtitle: isRTL
        ? "شاهد. جرب. حسن مظهرك."
        : "See. Try. Perfect Your Look.", //
      description: isRTL
        ? "دع المستخدمين يجربون العدسات اللاصقة بألوان وأنماط مختلفة افتراضياً في لحظات"
        : "Let users virtually try on contact lenses in different colors and styles instantly", //
      video: "/videos/lenses-eyecolor.mp4",
      link: "/hub/lenses/eye-color",
      keyFeatures: isRTL
        ? [
            "رسم خرائط واقعي للقزحية ومحاذاة للبؤبؤ", //
            "معاينة فورية لألوان وتأثيرات عدسات متعددة", //
            "يدعم كلاً من العدسات اليومية والتجميلية", //
          ]
        : [
            "Realistic iris mapping and pupil alignment", //
            "Instant preview of multiple lens colors and effects", //
            "Supports both daily wear and cosmetic lenses", //
          ],
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي شكل العين ومنطقة القزحية", //
            "يطبق الذكاء الاصطناعي ألوان العدسات وأنماطها بدقة", //
            "يمكن للمستخدمين تبديل نوع العدسة وأسلوبها", //
            "تعمل مع الكاميرا المباشرة أو الصور المحملة", //
          ]
        : [
            "AI detects eye shape and iris area", //
            "AI overlays lens colors and patterns with precision", //
            "Users can toggle lens type and style", //
            "Works with live camera or uploaded selfies", //
          ],
    },
  ];

  return (
    <div
      className={`bg-nova-dark relative min-h-screen text-white ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Navigation */}
      <div className="absolute w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* Hero Section */}
      <HubHero
        video="/videos/lenses-eyecolor.mp4"
        hubName={isRTL ? "  العدسات" : "Lenses"} //
        title={
          isRTL
            ? "بوابة ذكية لتجربة عدسات افتراضية فائقة الواقعية"
            : "A Smart Gateway To A Hyper-Realistic Virtual Lenses Experience" //
        }
        subtitle={
          isRTL
            ? "حل تقني جمالي غامر يغير كيفية اكتشاف المستخدمين للعدسات اللاصقة وتجربتها."
            : "An immersive beauty tech solution that transforms how users discover and try on contact lenses." //
        }
        dict={dict}
        locale={locale}
      />

      {/* What Is Section */}
      <HubWhatIsMakeup
        imageSrc="/images/hub/lenses-hub.png"
        dict={{
          ...dict,
          makeupHub: {
            whatIsMakeup: {
              title: isRTL ? "ما هو مركز العدسات؟" : "What Is Lenses Hub?", //
              description: isRTL
                ? "مركز العدسات هو تجربة عدسات افتراضية شاملة مدعومة بالواقع المعزز والذكاء الاصطناعي المتقدم. يعيد تعريف كيفية اكتشاف المستخدمين للعدسات اللاصقة وتجربتها واختيارها من خلال تقديم معاينات واقعية للغاية في الوقت الفعلي مباشرة عبر المتصفح، دون الحاجة لتطبيق. يساعد مركز العدسات العلامات التجارية وتجار التجزئة والمؤثرين على تقديم تجارب تجربة غامرة تبني الثقة وتعزز التفاعل وتدفع لتحقيق تحويلات أعلى."
                : "Lenses Hub is an all-in-one Virtual Lenses Experience powered by advanced AR and AI. It redefines how users discover, try, and choose contact lenses by offering hyper-realistic, real-time previews directly through the browser, no app required. Lenses Hub helps brands, retailers, and influencers deliver immersive try-on experiences that build confidence, boost engagement, and drive higher conversions.", //
            },
          },
        }}
        locale={locale}
      />

      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "عدسات تعزز ثقة العملاء"
            : "Lenses That Drive Customer Confidence" //
        }
        description={
          isRTL
            ? "امنح العملاء الوضوح والضمان من خلال تجارب العدسات الافتراضية."
            : "Give customers clarity and assurance through virtual lens try-ons." //
        }
      />

      {/* Why Choose Section (Key Features) */}
      <MakeupKeyFeatures
        title={
          isRTL
            ? "لماذا تختار مركز العدسات لعلامتك التجارية؟"
            : "Why Lenses Hub Works For Your Brand?" //
        }
        items={[
          {
            title: isRTL ? "اختبار آمن وصحي" : "Safe & Hygienic Testing", //
            description: isRTL
              ? "يستبدل أدوات الاختبار داخل المتجر بحل رقمي بالكامل وخالٍ من المخاطر يحمي صحة العملاء"
              : "Replaces in-store testers with a fully digital, risk-free solution that protects customer health", //
          },
          {
            title: isRTL ? "وصول سلس" : "Frictionless Access", //
            description: isRTL
              ? "يمكن للعملاء تجربة العدسات فوراً عبر أي متصفح لتجربة سلسة"
              : "Customers can try lenses instantly through any browser for a seamless experience", //
          },
          {
            title: isRTL
              ? "معاينات فائقة الواقعية"
              : "Hyper-Realistic Previews", //
            description: isRTL
              ? "اعرض للعملاء بالضبط كيف ستبدو العدسات في الواقع مع تصور دقيق للألوان وتصور الواقع المعزز فائق الدقة"
              : "Show customers exactly how lenses will look in real life with true-to-color, ultra-precise AR visualization", //
          },
        ]}
        mainImages={{
          left: {
            src: "/images/hub/lenses-left.png",
            width: "367px",
            height: "236px",
            left: "-3rem",
            bottom: "1rem",
          },
          right: {
            src: "/images/hub/lenses-right.png",
            width: "367px",
            height: "287px",
            top: "16rem",
            left: "12rem",
          },
          center: {
            src: "/images/hub/lenses-middle.png",
            width: "476px",
            height: "306px",
            top: "7rem",
          },
        }}
        dict={{
          ...dict,
          makeupHub: {
            makeupKeyFeatures: {
              badge: isRTL ? "الميزات" : "Features",
              title: isRTL
                ? "لماذا يعمل مركز العدسات لصالح علامتك التجارية؟"
                : "Why Lenses Hub Works For Your Brand?",
              features: [], // Handled by items prop above
            },
          },
        }}
        locale={locale}
      />

      {/* Built For Section */}
      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        title={
          isRTL
            ? "صُمم لخدمة كل خطوة من تجربة العدسات"
            : "Built To Serve Every Step Of The Lens Experience" //
        }
        subtitle={""}
        imageSrc="/images/hub/lenses.png"
        cards={[
          {
            title: isRTL
              ? "مؤثرين المكياج والجمال"
              : "Makeup & Beauty Influencers", //
            description: isRTL
              ? "إنشاء محتوى تفاعلي يقرن العدسات بمظاهر المكياج لإشراك الجماهير ودفع التفاعل"
              : "Create interactive content pairing lenses with makeup looks to engage audiences and drive interaction", //
          },
          {
            title: isRTL ? "علامات العدسات اللاصقة" : "Contact Lens Brands", //
            description: isRTL
              ? "دع العملاء يجربون العدسات الملونة افتراضياً للعثور على الدرجة المثالية وتعزيز ثقة الشراء"
              : "Let customers virtually try colored lenses to find their perfect shade and boost purchase confidence", //
          },
          {
            title: isRTL ? "متاجر البصريات" : "Optical Retailers", //
            description: isRTL
              ? "تعزيز التسوق داخل المتجر وعبر الإنترنت بتصور واقعي للعدسات"
              : "Enhance in-store and online shopping with realistic lens visualization", //
          },
          {
            title: isRTL
              ? "متاجر التجارة الإلكترونية للجمال والنظارات"
              : "E-commerce Beauty & Eyewear Stores", //
            description: isRTL
              ? "تقليل التردد والعربات المتروكة بمعاينات واقعية قبل وبعد"
              : "Reduce hesitation and abandoned carts with realistic before-and-after previews", //
          },
        ]}
      />

      {/* Statistics Section */}
      <HubStatistic
        data={{
          title: isRTL ? "الإحصائيات الرئيسية" : "Key Statistics",
          statistics: [
            {
              title: isRTL
                ? "زيادة في معدلات التحويل"
                : "Increase In Conversions Rates", //
              description: isRTL
                ? "أفادت بها العلامات التجارية التي تدمج التجربة الافتراضية."
                : "Reported by brands integrating virtual try-on.", //
              percentage: "40%", //
            },
            {
              title: isRTL
                ? "العملاء يفضلون المواقع"
                : "Customers Prefer Sites", //
              description: isRTL
                ? "التي تقدم قدرات تجربة الواقع المعزز."
                : "That offer augmented reality try-on capabilities.", //
              percentage: "60%", //
            },
            {
              title: isRTL
                ? "من المتسوقين يقولون أن الواقع المعزز يساعدهم"
                : "Of Shoppers Say AR Helps", //
              description: isRTL
                ? " في رؤية الاختلافات مثل اللون والأسلوب بفعالية أكبر."
                : "Them view variations like color and style more effectively.", //
              percentage: "77%", //
            },
          ],
        }}
        dict={dict}
        locale={locale}
      />

      <TechLaunchSection dict={dict} locale={locale} />

      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LensesHubPageClient;
