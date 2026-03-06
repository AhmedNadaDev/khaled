"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import HubWhatIsMakeup from "@/components/templates/hub-what-is-makeup";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";

interface HairHubPageClientProps {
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

const HairHubPageClient = ({ dict, locale }: HairHubPageClientProps) => {
  const isRTL = locale === "ar";

  // Slides configuration based on "Hair Transformations, Made Virtual" screenshot
  const slides: SuiteCarouselSlide[] = [
    {
      key: "hair-dye",
      title: isRTL ? "تجربة صبغة الشعر الافتراضية" : "Hair Dye VTO",
      subtitle: isRTL
        ? "ثورة في تجربة اختيار الألوان من خلال معاينات فورية لصبغات الشعر الافتراضية"
        : "Revolutionize Hair Color Trial With VTO",
      description: isRTL
        ? "اسمح للمستخدمين بتجربة مجموعة واسعة من درجات الصبغات لرؤية كيف يغيّر كل لون مظهرهم."
        : "Let users preview diverse hair dye shades to see each color's impact on their look",
      video: "/videos/hair-hairdye.mp4",
      link: "/hub/hair/hair-dye",
      keyFeatures: isRTL
        ? [
            "تجربة فورية لمجموعة واسعة من درجات الألوان",
            "نتائج دقيقة وواقعية لجميع أنواع وأطوال الشعر",
            "مزج ديناميكي لمظهر طبيعي وشخصي",
            "لا حاجة لتطبيق – يعمل بالكامل عبر المتصفح",
          ]
        : [
            "Real-time try-on for a broad spectrum of shades",
            "Accurate, realistic results across all hair types and lengths",
            "Dynamic blending for a natural and personalized appearance",
          ],
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي الشعر ويحدده باستخدام معالجة تكيفية ذكية",
            "يطبّق الدرجات والتدرجات بسلاسة للحصول على مظهر طبيعي",
            "يتكيف تلقائياً مع شكل الوجه، وظروف الإضاءة، ولون البشرة",
            "يعمل بالكاميرا المباشرة أو عبر صور/مقاطع فيديو مرفوعة",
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
        video="/videos/hair-hairdye.mp4"
        hubName={isRTL ? "الشعر" : "Hair"} //
        title={
          isRTL
            ? "بوابتك الذكية إلى تجربة شعر افتراضية شاملة"
            : "A Smart Hub To An All-In-One Virtual Hair Experience" //
        }
        subtitle={
          isRTL
            ? "حل متقدم في تكنولوجيا التجميل يعيد تصور كيفية استكشاف العملاء لمنتجات الشعر وتجربتها واختيارها، يجمع بين تقنيات الذكاء الاصطناعي والواقع المعزز لتقديم تجربة واقعية. "
            : "A next-gen beauty tech solution that reimagines how customers explore, experiment with, and choose hair products." //
        }
        
        dict={dict}
        locale={locale}
      />

      {/* What Is Section */}
      <HubWhatIsMakeup
        imageSrc="/images/hub/hair-hub.png"
        dict={{
          ...dict,
          makeupHub: {
            whatIsMakeup: {
              title: isRTL ? "ما هو مركز الشعر؟" : "What Is Hair Hub?", //
              description: isRTL
                ? " منصة متكاملة لتجربة الشعر الافتراضية، مدعومة بتقنيات الذكاء الاصطناعي والواقع المعزز المتقدمة. يتيح للعملاء استكشاف ألوان الشعر وتجربتها ومعاينتها في الوقت الفعلي مباشرة عبر المتصفح، دون الحاجة إلى تطبيق. صُمم خصيصاً للعلامات التجارية، وصالونات التجميل، ومتاجر التجارة الإلكترونية، ليحوّل تسوق منتجات الشعر إلى رحلة تفاعلية تعزز الثقة والمشاركة ومعدلات التحويل"
                : "Hair Hub is an all-in-one Virtual Hair Experience powered by advanced AR and AI technology. It enables customers to explore, experiment, and preview hair colors in real time, directly through their browser, no app required. Designed for brands, salons, and e-commerce platforms, Hair Hub transforms hair products shopping into an interactive journey that boosts confidence, engagement, and conversions", //
            },
          },
        }}
        locale={locale}
      />

      {/* Product Suites Carousel */}
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "صبغات الشعر، أصبحت رقمية"
            : "Hair Transformations, Made Virtual" //
        }
        description={
          isRTL
            ? "عزز ثقة عملائك بتحولات شعر في الوقت الفعلي."
            : "Boost your customers confidence with real-time hair transformations." //
        }
      />

      <MakeupKeyFeatures
        title={
          isRTL
            ? "لماذا تختار مركز الشعر لعلامتك التجارية؟"
            : "Why Lenses Hub Works For Your Brand?"
        }
        items={[
          {
            title: isRTL ? "اختبار بدون التزام" : "Zero Commitment Testing",
            description: isRTL
              ? "يتيح للعملاء تجربة درجات ألوان جريئة أو خفيفة دون خطر التلف أو الندم"
              : "Lets customers experiment with bold or subtle shades without the risk of damage or regret",
          },
          {
            title: isRTL ? "ملاحظات فورية" : "Instant Feedback",
            description: isRTL
              ? " تتيح للعملاء اختبار الدرجات الجريئة أو الناعمة من دون أي مخاطر تلف أو شعور بالندم."
              : "Customers can switch between hair colors and see how each one looks in real time",
          },
          {
            title: isRTL ? "دقة ألوان واقعية" : "True-to-Life Color Accuracy",
            description: isRTL
              ? "يوفر درجات الوان واقعية للغاية تتكيف مع أنسجة الشعر المختلفة والإضاءة للحصول على المعاينة الأكثر طبيعية"
              : "Delivers hyper-realistic shades that adapt to different hair textures and lighting for the most natural preview",
          },
        ]}
        mainImages={{
          left: {
            src: "/images/hub/hair-left.png",
            width: "367px",
            height: "236px",
            left: "-3rem",
            bottom: "1rem",
          },
          right: {
            src: "/images/hub/hair-right.png",
            width: "367px",
            height: "287px",
            top: "16rem",
            left: "12rem",
          },
          center: {
            src: "/images/hub/hair-middle.png",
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
              features: [],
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
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        subtitle={""}
        imageSrc="/images/hub/hair.png"
        cards={[
          {
            title: isRTL
              ? "علامات العناية بالشعر والتصفيف"
              : "Haircare & Hairstyling Brands",
            description: isRTL
              ? "دع العملاء يستكشفون ألواناً مختلفة من خلال محاكاة واقعية بتقنية الواقع المعزز قبل اتخاذ القرار."
              : "Let customers explore different colors with realistic AR simulations before committing",
          },
          {
            title: isRTL ? "الصالونات ومحلات التصفيف" : "Salons & Barbershops",
            description: isRTL
              ? "امنح العملاء معاينة لمظهرهم الجديد قبل التنفيذ لزيادة رضاهم وثقتهم."
              : "Offer clients a preview of their new look during consultations to boost satisfaction and confidence",
          },
          {
            title: isRTL
              ? "متاجر منتجات الشعر الإلكترونية"
              : "E-commerce Hair Product Stores",
            description: isRTL
              ? "اعرض كيف ستبدو الباروكات والأصباغ في الحياة الواقعية لزيادة معدلات التحويل."
              : "Showcase how wigs, extensions, and dyes will appear in real life to drive higher conversions",
          },
          {
            title: isRTL
              ? "المؤثرون في الموضة والجمال"
              : "Fashion & Beauty Influencers",
            description: isRTL
              ? "اصنع محتوى جذاباً يعتمد على صيحات الشعر مع تجارب افتراضية تفاعلية تثير تفاعل المتابعين."
              : "Create engaging, trend-driven hair try-on content that resonates with followers",
          },
        ]}
      />

      {/* Statistics Section */}
      <HubStatistic
        data={{
          title: isRTL ? "إحصاءات رئيسية " : "Key Statistics",
          statistics: [
            {
              title: isRTL
                ? "زيادة في معدلات التحويل"
                : "Increase In Conversion Rates",
              description: isRTL
                ? "زيادة بنسبة 94% في معدلات التحويل عند تفعيل التجربة الافتراضية للشعر."
                : "When virtual hair try-on is enabled",
              percentage: "94%",
            },
            {
              title: isRTL ? "انخفاض في المرتجعات" : "Reduction In Returns",
              description: isRTL
                ? "انخفاض بنسبة 40% في معدلات الإرجاع من خلال مساعدة المستخدمين على تصور النتائج."
                : "By helping users visualize outcomes",
              percentage: "40%",
            },
            {
              title: isRTL ? "زيادة في التفاعل" : "Increase In Engagement",
              description: isRTL
                ? "يقضي العملاء وقتًا أطول يصل إلى 4× في التفاعل مع المنتجات عند وجود أدوات بصرية بالواقع الافتراضي / المعزز."
                : "Through virtual hair styling features.",
              percentage: "40%",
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

export default HairHubPageClient;
