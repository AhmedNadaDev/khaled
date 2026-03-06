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

interface AccessoriesPageClientProps {
  dict: {
    accessoriesHub: {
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
    hubSuitesAccessories?: {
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

const AccessoriesPageClient = ({
  dict,
  locale,
}: AccessoriesPageClientProps) => {
  const ACCESSORIES_CONFIG: SuiteConfigMap = {
    1: {
      image: "/images/hub/head.png",
      path: "/hub/accessories/head-accessories-suite",
    },
    2: {
      image: "/images/hub/neck.png",
      path: "/hub/accessories/neck-accessories-suite",
    },
    3: {
      image: "/images/demo/checker.png",
      path: "/hub/accessories/hand-accessories-suite",
    },
    4: {
      image: "/images/hub/face.png",
      path: "/hub/accessories/face-accessories-suite",
    },
  };

  const isRTL = locale === "ar";

  // console.log("dict:", dict);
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
        hubImgPath="/images/neck-chokers.png"
        hubName={dict.accessoriesHub.hubName}
        title={
          isRTL
            ? "تجربتك الافتراضية الشاملة للإكسسوارات"
            : "Your All-in-One Virtual Accessories Experience"
        }
        subtitle={
          isRTL
            ? "مركز الإكسسوارات هو حل تنسيق افتراضي متكامل يُحدث ثورة في كيفية اكتشاف العملاء للإكسسوارات وتجربتها وشرائها."
            : "The Accessories Hub is a complete virtual styling solution that revolutionizes how customers discover, try, and shop for accessories."
        }
        dict={dict}
        locale={locale}
      />

      <HubWhatIsMakeup
        imageSrc="/images/hub/accessories.png"
        dict={{
          ...dict,
          makeupHub: dict.accessoriesHub,
        }}
        locale={locale}
      />

      {/* Product Suites Section */}
      <HubSuites
        suiteConfig={ACCESSORIES_CONFIG}
        data={{
          title: isRTL
            ? "اكتشف مركز الإكسسوارات الكامل"
            : "Discover the Complete Accessories Hub",
          description: isRTL
            ? "أحدث ثورة في كيفية اكتشاف العملاء للإكسسوارات وتجربتها وشرائها."
            : "Revolutionize how customers discover, try, and shop for accessories.",
          suites: [
            {
              id: 1,
              title: isRTL
                ? "مجموعة إكسسوارات الرأس"
                : "Head Accessories Suite",
              description: isRTL
                ? [
                    "تجربة افتراضية فورية للقبعات، الكابات، التيجان، التيجان الملكية، وأربطة الرأس",
                    "ضبط ثلاثي الأبعاد دقيق وتكيّف تلقائي مع مختلف أشكال الرأس",
                    "إضاءة طبيعية وعرض نسيج واقعي لأعلى درجات المحاكاة",
                  ]
                : [
                    "Real-time virtual try-on for hats, caps, tiaras, crowns, and headbands",
                    "Accurate 3D placement and automatic adaptation to various head shapes",
                    "Natural lighting and realistic texture rendering for high realism",
                  ],
            },
            {
              id: 2,
              title: isRTL
                ? "مجموعة إكسسوارات الوجه"
                : "Face Accessories Suite",
              description: isRTL
                ? [
                    "تجربة افتراضية للنظارات الطبية، النظارات الشمسية، والأقراط",
                    "زيادة فرص استكشاف الأنماط الجريئة أو غير المألوفة من خلال المعاينات التفاعلية",
                    "عرض من زوايا متعددة لمظهر طبيعي أثناء تحريك أو إمالة الرأس",
                  ]
                : [
                    "Virtual try-on for eyeglasses, sunglasses, and earrings",
                    "Increases exploration of bold or unfamiliar styles through interactive previews",
                    "Multi-angle rendering for a natural look as the user moves or tilts their head",
                  ],
            },
            {
              id: 3,
              title: isRTL ? "مجموعة إكسسوارات اليد" : "Hand Accessories Suite",
              description: isRTL
                ? [
                    "تجربة افتراضية مخصصة للخواتم، الأساور، الأساور العريضة، والساعات",
                    "زيادة فرص استكشاف الأنماط الجريئة أو غير المألوفة من خلال المعاينات التفاعلية",
                    "عرض تفاعلي يستجيب لحركة اليد ويُظهر كيف تتحرك الإكسسوارات معها",
                  ]
                : [
                    "Dedicated virtual try-on for rings, bracelets, bangles, and watches",
                    "Increases exploration of bold or unfamiliar styles through interactive previews",
                    "Motion-responsive previews to show how accessories move with the hand",
                  ],
            },
            {
              id: 4,
              title: isRTL
                ? "مجموعة إكسسوارات الرقبة"
                : "Neck Accessories Suite",
              description: isRTL
                ? [
                    "تجربة افتراضية للقلائد، التشوكر، العقود، والأوشحة",
                    "محاكاة واقعية لانسياب القطع حسب شكل الرقبة ووضعية الجسم",
                    "تجربة عبر الكاميرا المباشرة أو رفع صورة/فيديو",
                  ]
                : [
                    "Virtual try-on for necklaces, chokers, pendants, and scarves",
                    "Realistic draping simulations based on neck shape and posture",
                    "Try via live camera or uploaded image/video",
                  ],
            },
          ],
        }}
        locale={locale}
        showCTA={false}
      />
      <div className="pt-40 pb-5">
        <MakeupKeyFeatures
          title={
            isRTL
              ? "لماذا يعمل مركز الإكسسوارات لصالح علامتك التجارية؟"
              : "Why Accessories Hub Works for Your Brand?"
          }
          items={[
            {
              title: isRTL ? "تنسيق شامل" : "All-in-One Styling",
              description: isRTL
                ? "دع المتسوقين يجربون وينسقون إكسسوارات متعددة معاً، مما يعزز التفاعل وقيمة السلة"
                : "Let shoppers try and style multiple accessories together, driving engagement and higher basket value",
            },
            {
              title: isRTL ? "ثقة الملاءمة المثالية" : "Perfect Fit Confidence",
              description: isRTL
                ? "يمكن للعملاء رؤية كيف تتماشى الإكسسوارات مع بنيتهم الفريدة قبل الشراء"
                : "Customers can see how accessories align with their unique structure before buying",
            },
            {
              title: isRTL
                ? "استكشاف الأسلوب أصبح سهلاً"
                : "Style Exploration Made Easy",
              description: isRTL
                ? "يمكن للمتسوقين تجربة أنماط وتصاميم إكسسوارات متعددة افتراضياً دون ارتدائها فعلياً"
                : "Shoppers can virtually try multiple accessory styles and designs without physically wearing them",
            },
          ]}
          mainImages={{
            left: {
              width: "282px",
              height: "367px",
              src: "/images/hub/accessory-left.png",
              left: "-75px",
              bottom: "-100px",
            },
            right: {
              width: "270px",
              height: "367px",
              src: "/images/hub/accessory-right.png",
              bottom: "-50px",
              right: "-25px",
            },
            center: {
              width: "476px",
              height: "594px",
              src: "/images/hub/accessory-middle.png",
              top: "0px",
            },
          }}
          dict={{
            ...dict,
            makeupHub: dict.accessoriesHub,
          }}
          locale={locale}
        />
      </div>
      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who is this technology built for?"
        }
        subtitle={""}
        imageSrc="/images/hub/accessory-section-5.jpg"
        cards={[
          {
            title: isRTL ? "علامات المجوهرات" : "Jewelry Brands",
            description: isRTL
              ? "قدم للعملاء القدرة على تجربة القلائد، الأقراط، النظارات الشمسية، والمزيد افتراضياً قبل الشراء"
              : "Offer customers the ability to virtually try on necklaces, earrings, sunglasses, and more before buying",
          },
          {
            title: isRTL
              ? "سلاسل التجزئة والبوتيكات"
              : "Retail Chains & Boutiques",
            description: isRTL
              ? "جلب تجارب القياس بالواقع المعزز إلى شاشات العرض داخل المتجر، مما يعزز رحلة التسوق"
              : "Bring AR try-on experiences to in-store displays, enhancing the shopping journey",
          },
          {
            title: isRTL
              ? "منسقي الأزياء والمؤثرين"
              : "Fashion Stylists & Influencers",
            description: isRTL
              ? "إنشاء محتوى جذاب وقابل للمشاركة مع صور واقعية لتجربة الإكسسوارات تدفع التفاعل الاجتماعي"
              : "Create engaging, shareable content with realistic accessory try-on visuals that drive social",
          },
          {
            title: isRTL ? "متاجر التجارة الإلكترونية" : "E-commerce Stores",
            description: isRTL
              ? "زيادة معدلات التحويل عبر الإنترنت من خلال مساعدة المتسوقين على رؤية كيف تبدو الإكسسوارات عليهم في الوقت الفعلي"
              : "Increase online conversion rates by helping shoppers see how accessories look on them in real time",
          },
        ]}
        accentColor="#4AA0F7"
      />

      {/* Statistics Section */}
      <HubStatistic
        data={{
          title: isRTL ? "الإحصائيات الرئيسية" : "Key Statistics",
          statistics: [
            {
              title: isRTL
                ? "زيادة في معدلات التحويل"
                : "Increase In Conversion Rates",
              description: isRTL
                ? "عند استخدام ميزات التجربة الافتراضية."
                : "When VTO features are used.",
              percentage: "30%",
            },
            {
              title: isRTL ? "انخفاض في المرتجعات" : "Reduction In Returns",
              description: isRTL
                ? "وفقاً لتقارير العلامات التجارية التي تستخدم الواقع المعزز"
                : "Reported by brands using AR",
              percentage: "25%",
            },
            {
              title: isRTL ? "وقت تفاعل أكثر" : "More Interacting Time",
              description: isRTL
                ? "مع التجربة الافتراضية مقارنة بالمشاهدات الثابتة."
                : "With VTO compared to static views.",
              percentage: "200%",
            },
          ],
        }}
        dict={dict}
        locale={locale}
      />

      <TechLaunchSection dict={dict} locale={locale} />

      <Footer dict={dict} />
    </div>
  );
};

export default AccessoriesPageClient;
