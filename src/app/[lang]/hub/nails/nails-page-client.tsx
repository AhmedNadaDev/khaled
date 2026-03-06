"use client";

import { Footer } from "@/components/templates/footer";
import HubBuildForMakeup from "@/components/templates/hub-build-for-makeup";
import HubHero from "@/components/templates/hub-hero";
import HubStatistic from "@/components/templates/hub-statistic";
import MakeupKeyFeatures from "@/components/templates/makeup-key-features";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface NailsHubPageClientProps {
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

const NailsHubPageClient = ({ dict, locale }: NailsHubPageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "nail-polish",
      title: isRTL ? "تجربة الطلاء الافتراضية" : "Nail Polish VTO",
      subtitle: isRTL
        ? "تجربة ذكية لاختيار لون طلاء الأظافر الأمثل"
        : "Color. Try. Perfect Your Nails.",
      description: isRTL
        ? "اسمح للمستخدمين بتجربة مجموعة واسعة من ألوان طلاء الأظافر بشكل افتراضي وفي الوقت الفعلي"
        : "Let users virtually try on a wide variety of nail polish shades and finishes in real time",
      video: "/videos/nails-nailpolish.mp4",
      link: "/hub/nails/nail-polish",
      keyFeatures: isRTL
        ? [
            "محاكاة واقعية لألوان الطلاء",
            "مجموعة واسعة من الدرجات واللمسات النهائية",
            "يدعم أشكال أظافر مختلفة",
            "يعمل مباشرة عبر المتصفح دون الحاجة إلى تطبيق",
          ]
        : [
            "Realistic nail polish color simulation",
            "Wide range of shades and finishes to explore",
            "Supports different nail shapes",
          ],
      howItWorks: isRTL
        ? [
            "يتعرف الذكاء الاصطناعي على اليد ويحدد أطراف الأصابع بدقة",
            "يطبق ألوان الطلاء بسلاسة على الأظافر",
            "يتكيف مع لون البشرة، ظروف الإضاءة، ووضعية اليد",
            "يعمل عبر الكاميرا المباشرة أو الوسائط المرفوعة",
          ]
        : [
            "AI detects hands with smart fingertip segmentation",
            "Applies polish colors seamlessly across nails",
            "Adapts to skin tone, lighting conditions, and hand positions",
            "Works via live camera or uploaded photos/videos",
          ],
    },
    {
      key: "press-on-nails",
      title: isRTL ? "تجربة الأظافر اللاصقة" : "Press-On Nails VTO",
      subtitle: isRTL
        ? "تجربة فورية. ستايل مثالي. كل مرة."
        : "Instant Style. Perfect Fit. Every Time.",
      description: isRTL
        ? "امنح العملاء فرصة لتجربة تصميمات للأظافر بشكل افتراضي، ليروا كيف سيبدو كل تصميم على أيديهم قبل الشراء."
        : "Let users virtually try on pre-designed press-on nail styles, helping them see how each design looks on their hands",
      video: "/videos/nails-pressonnails.mp4",
      link: "/hub/nails/press-on-nails",
      keyFeatures: isRTL
        ? [
            "مجموعة واسعة من التصاميم والأشكال",
            "محاكاة واقعية لملاءمة الأظافر الجاهزة",
            "يدعم مختلف ألوان البشرة ووضعيات اليد",
            "يعمل عبر المتصفح مباشرة دون الحاجة إلى تطبيق",
          ]
        : [
            "Variety of press-on styles and shapes",
            "Fully browser-based, no app required",
            "Supports different skin tones and hand positions",
          ],
      howItWorks: isRTL
        ? [
            "يتتبع الذكاء الاصطناعي وضعيات اليد والأصابع بدقة",
            "يضع تصاميم الأظافر الجاهزة في الوقت الفعلي",
            "يعمل بسلاسة مع الكاميرا المباشرة أو الصور المرفوعة لليد",
          ]
        : [
            "AI tracks hand and finger positions with precision",
            "Overlays press-on nail designs in real time",
            "Works seamlessly with live camera or uploaded hand photos/videos",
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
        video="/videos/nails-nailpolish.mp4"
        hubName={isRTL ? "الأظافر" : "Nails"} //
        title={
          isRTL
            ? "بوابة ذكية إلى تجربة أظافر افتراضية شاملة"
            : "A Smart Gateway To An All-In-One Virtual Nail Experience." //
        }
        subtitle={
          isRTL
            ? "مركز الأظافر الكامل هو حل متطور في تكنولوجيا التجميل يُحدث تحولًا في كيفية استكشاف العملاء لألوان وأنماط الأظافر عبر الإنترنت"
            : "The Complete Nails Hub is a cutting-edge beauty tech solution that transforms how customers explore nail colors and styles online." //
        }
        dict={dict}
        locale={locale}
      />

      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "اكتشف مركز الأظافر الكامل"
            : "Discover The Complete Nails Hub" //
        }
        description={
          isRTL
            ? "اسمح للعملاء بتصور درجات طلاء الأظافر المختلفة والاظافر اللاصقة مباشرةً على أيديهم."
            : "Allow customers to visualize different nail shades and pre-designed sets directly on their hands" //
        }
      />

      {/* Why Choose Section (Key Features) */}
      <MakeupKeyFeatures
        title={
          isRTL
            ? "لماذا تختار مركز الأظافر الكامل لعلامتك التجارية؟"
            : "Why Nails Hub Works For Your Brand?" // (Correction from image context)
        }
        items={[
          {
            title: isRTL
              ? "تجربة عدة تصاميم مرة واحدة"
              : "Multiple Designs at Once",
            description: isRTL
              ? "يمكن للمتسوقين مقارنة ألوان ونقوش الأظافر المختلفة جنباً إلى جنب لاتخاذ قرار أسرع"
              : "Shoppers can compare different nail colors and patterns side by side for faster decision-making",
          },
          {
            title: isRTL ? "تجربة التصاميم فوراً" : "Real-Time Shade Try-On",
            description: isRTL
              ? "استعرض ألوان طلاء الأظافر، اللمسات النهائية، وتصاميم الأظافر اللاصقة مباشرة على يدي العميل في الوقت الفعلي."
              : "Instantly preview nail polish colors, finishes, and press-on designs directly on the user's hands",
          },
          {
            title: isRTL ? "تصفح ألوان متعددة" : "Color Palette Browsing",
            description: isRTL
              ? "يستطيع المستخدم تصفح مجموعة واسعة من ألوان الطلاء، من الكلاسيكية والمحايدة إلى النيون والباستيل العصري."
              : "The user can explore a wide spectrum of polish shades, from classic and neutrals to trendy neons and pastels",
          },
        ]}
        mainImages={{
          left: "/images/hub/nails-left.png",
          right: "/images/hub/nails-right.png",
          center: "/images/hub/nails-middle.png",
        }}
        dict={{
          ...dict,
          makeupHub: {
            makeupKeyFeatures: {
              badge: isRTL ? "الميزات" : "Features",
              title: isRTL
                ? "لماذا تختار مركز الأظافر الكامل لعلامتك التجارية؟"
                : "Why Nails Hub Works For Your Brand?",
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
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        subtitle={""}
        imageSrc="/images/hub/nails.png"
        cards={[
          {
            title: isRTL
              ? "علامات طلاء الأظافر والعناية بها"
              : "Nail Care Brands",
            description: isRTL
              ? "اسمح للعملاء بمعاينة الدرجات، اللمسات النهائية، وتصاميم الأظافر اللاصقة قبل الشراء."
              : "Let customers preview shades, finishes, and press-on styles before purchasing",
          },
          {
            title: isRTL
              ? "الصالونات وفنيو الأظافر"
              : "Salons & Nail Technicians",
            description: isRTL
              ? "قدّم للعملاء تجربة افتراضية للألوان والأنماط لتعزيز الثقة بالحجز."
              : "Offer clients a virtual trial of colors and styles to boost booking confidence",
          },
          {
            title: isRTL
              ? "متاجر التجميل الإلكترونية"
              : "E-commerce Beauty Stores",
            description: isRTL
              ? "قلل المرتجعات وزد التحويلات عبر تجارب الأظافر الافتراضية التفاعلية."
              : "Reduce returns and increase conversions with interactive nail try-ons",
          },
          {
            title: isRTL
              ? "مؤثرو الجمال ومنشئو المحتوى"
              : "Beauty Influencers & Content Creators",
            description: isRTL
              ? "اعرض إطلالات أظافر عصرية وتصاميم لاصقة في محتوى تفاعلي قابل للتسوق."
              : "Showcase trendy nail looks and press-on designs in engaging, shoppable content.",
          },
        ]}
      />

      {/* Statistics Section */}
      <HubStatistic
        data={{
          title: isRTL ? " إحصائيات رئيسية " : "Key Statistics", //
          statistics: [
            {
              title: isRTL
                ? " زيادة في معدلات إضافة إلى السلة"
                : "Increase In Add-to-cart",
              description: isRTL
                ? "زيادة بنسبة 60% في معدلات إضافة منتجات الأظافر إلى عربة التسوق بعد تطبيق تجربة الواقع الافتراضي."
                : "Conversions for nail products after implementing VTO.",
              percentage: "60%",
            },
            {
              title: isRTL ? " وقت أطول مقضى" : "Longer Time Spent",
              description: isRTL
                ? "العملاء يقضون أكثر من 100% وقت أطول على صفحات المنتجات عند استخدام تجربة الأظافر الافتراضية."
                : "By customers on product pages with virtual nail try-on",
              percentage: "100%",
            },
            {
              title: isRTL ? "زيارات متكررة أعلى" : "Higher repeat visits",
              description: isRTL
                ? "معدلات تكرار زيارات أعلى من المتسوقين الذين يتفاعلون مع تجارب الأظافر بالواقع المعزز."
                : "From shoppers engaging with AR nail experiences.",
              percentage: "20%",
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

export default NailsHubPageClient;
