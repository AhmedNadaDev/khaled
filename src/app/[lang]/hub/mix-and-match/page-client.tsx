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

interface MixNMatchHubPageClientProps {
  dict: any;
  locale: string;
}

const MixNMatchHubPageClient = ({
  dict,
  locale,
}: MixNMatchHubPageClientProps) => {
  // Configuration for the Mix'n'Match Suites based on screenshots
  const MIX_MATCH_CONFIG: SuiteConfigMap = {
    1: {
      video: "/videos/mix&match/makeup.mp4",
      path: "/hub/mix-and-match/makeup",
    },
    2: {
      video: "/videos/mix&match/acc.mp4",
      path: "/hub/mix-and-match/accessories",
    },
    3: {
      video: "/videos/mix&match/makeup&acc.mp4",
      path: "/hub/mix-and-match/makeup&accessories",
    },
    4: {
      image: "/images/gate/mix&match/lense.png",
      path: "/hub/mix-and-match/lenses-hub",
    },
    5: {
      image: "/images/demo/checker.png",
      path: "/hub/mix-and-match/hair-hub",
    },
    6: {
      image: "/images/demo/checker.png",
      path: "/hub/mix-and-match/nails-hub",
    },
  };

  const isRTL = locale === "ar";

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
        hubImgPath="/images/demo/checker.png"
        hubName={isRTL ? "المزج والتنسيق" : "Mix'n'Match"}
        title={
          isRTL
            ? "مركزك الذكي لدمج الجمال والأناقة بسلاسة"
            : "Your Smart Center For Seamless Beauty & Style Integration" //
        }
        subtitle={
          isRTL
            ? "تجربة افتراضية غامرة بالكامل تتيح للمستخدمين الجمع بين تقنيات الجمال والإكسسوارات في وقت واحد."
            : "A fully immersive virtual experience that allows users to combine multiple beauty and accessory technologies simultaneously." //
        }
        dict={dict}
        locale={locale}
      />

      {/* What Is Section */}
      <HubWhatIsMakeup
        imageSrc="/images/gate/mix&match/what-is.png"
        dict={{
          ...dict,
          makeupHub: {
            whatIsMakeup: {
              title: isRTL
                ? "ما هو مركز المزج والتنسيق؟"
                : "What Is Mix'n'Match Hub?", //
              description: isRTL
                ? " تجربة افتراضية مبتكرة تتيح للمستخدمين دمج المكياج والإكسسوارات ومنتجات اليد والأظافر في تجربة واحدة سلسة. بدلاً من تجربة كل منتج على حدة، يمكن للمتسوقين مزج وتنسيق إطلالات كاملة على الفور، مما يخلق رحلة تسوق شخصية، تفاعلية، وتعزز الثقة.مع مركز المزج والتنسيق تستطيع العلامات التجارية أن تتجاوز حدود تجربة المنتجات الفردية لتقدم تجربة تنسيق متكاملة وشاملة."
                : "A virtual try-on experience that lets users seamlessly combine makeup, accessories, and hand styling in one experience. Instead of testing products separately, shoppers can mix and match products instantly, creating a personalized, interactive, and confidence-boosting shopping journey", //
            },
          },
        }}
        locale={locale}
      />

      {/* Product Suites Section */}
      <HubSuites
        suiteConfig={MIX_MATCH_CONFIG}
        data={{
          title: isRTL
            ? "اكتشف مركز المزج والتنسيق الكامل"
            : "Discover the Complete Mix'n'Match Hub",
          description: isRTL
            ? "يسمح للمستخدمين بتجربة ومزج منتجات متعددة في وقت واحد، افتراضياً"
            : "Allows users to try and mix multiple products at once, Virtually",
          suites: [
            {
              id: 3, // Source: image_c175d7.png
              title: isRTL
                ? " جناح دمج وتنسيق المكياج والإكسسوارات"
                : "Makeup & Accessories Mix'n'Match Suite",
              description: isRTL
                ? [
                    "تنسيق متكامل يجمع بين المكياج والإكسسوارات في تجربة واحدة",
                    "مزج مرن لربط أي إطلالة جمالية مع مجوهرات أو عناصر موضة",
                    "تجربة موحدة لتنسيق افتراضي شامل في مكان واحد",
                  ]
                : [
                    "Hybrid styling – Combine makeup & accessories in one try-on",
                    "Flexible mix – Pair any beauty look with jewelry or fashion items",
                    "Unified experience – Seamless, all-in-one virtual styling",
                  ],
            },
            {
              id: 4, // Source: image_c175d2.png
              title: isRTL ? "مركز العدسات" : "Lenses Hub",
              description: isRTL
                ? [
                    "معاينة فورية لألوان وتأثيرات عدسات متعددة",
                    "اختبار آمن وصحي على العملاء",
                    "لا يتطلب تطبيقاً، يعتمد بالكامل على المتصفح",
                  ]
                : [
                    "Instant preview of multiple lens colors and effects",
                    "Safe & Hygienic Testing",
                    "No app required, fully browser-based",
                  ],
            },
            {
              id: 1, // Source: image_c175b3.png
              title: isRTL ? "جناح مزج وتنسيق المكياج" : "Makeup Mix'n'Match Suite",
              description: isRTL
                ? [
                    "تمزج بين تجارب المكياج (الشفاه، العيون، الوجه والشعر)",
                    "مجموعة واسعة من الأدوات الافتراضية للاختيار من بينها",
                    "معاينات فورية، بدون الحاجة إلى تطبيقات، فقط اضغط وجرب",
                  ]
                : [
                    "Mix between makeup try-ons (Lips, eyes, face & hair)",
                    "wide variety of virtual tools to choose from.",
                    "Instant previews, no tools, just tap & try",
                  ],
            },
            {
              id: 2, // Source: image_c175b7.png
              title: isRTL
                ? "جناح مزج وتنسيق الإكسسوارات"
                : "Accessories Mix'n'Match Suite",
              description: isRTL
                ? [
                    "تمزج بين تجارب الإكسسوارات، من غطاء الرأس حتى الخواتم",
                    "مجموعة واسعة من الأدوات الافتراضية للاختيار من بينها",
                    "مزج وتنسيق سلس لتصميم إطلالات كاملة في تجربة واحدة",
                  ]
                : [
                    "Mix between different accessory try-ons, from headwear to rings",
                    "Wide variety of virtual tools to choose from",
                    "Seamless mix & match to style full looks in one experience",
                  ],
            },
            {
              id: 5, // Source: image_c175d5.png
              title: isRTL ? "مركز الشعر" : "Hair Hub",
              description: isRTL
                ? [
                    "مجموعة واسعة من ظلال صبغ الشعر للاختيار من بينها",
                    "نتائج دقيقة وواقعية عبر جميع أنواع وأطوال الشعر",
                    "يعمل مع الكاميرا المباشرة أو الصور/الفيديوهات المحملة",
                  ]
                : [
                    "Wide range of hair dye shades to choose from",
                    "Accurate, realistic results across all hair types and lengths",
                    "Works with live camera or uploaded selfies/videos",
                  ],
            },
            {
              id: 6, // Source: image_c175ba.png
              title: isRTL ? "مركز الأظافر" : "Nails Hub",
              description: isRTL
                ? [
                    "المزج بين طلاء الأظافر وتركيبات الأظافر الافتراضية",
                    "مجموعة واسعة من الظلال والأنماط للاختيار من بينها",
                    "يعتمد بالكامل على المتصفح، لا يتطلب تطبيقاً",
                  ]
                : [
                    "Mix between Nail Polish VTO & Press-On Nails VTO",
                    "Wide variety shades and styles to choose from",
                    "Fully browser-based, no app required",
                  ],
            },
          ],
        }}
        locale={locale}
        showCTA={false}
      />

      {/* Key Features Section */}
      <MakeupKeyFeatures
        title={
          isRTL
            ? "كيف يعمل مركز المزج والتنسيق لصالح علامتك التجارية؟"
            : "Why Mix'n'Match Hub Works For Your Brand?" //
        }
        items={[
          {
            title: isRTL ? "تجربة موحدة" : "Unified Experience", //
            description: isRTL
              ? "تمكن العملاء من تجربة المكياج، الإكسسوارات، والأظافر معًا في منصة واحدة سلسة."
              : "Allow customers to try makeup, accessories, and nails together in one seamless platform", //
          },
          {
            title: isRTL
              ? "زيادة قيمة السلة"
              : "Higher Basket Value", //
            description: isRTL
              ? "تحفّز العملاء على شراء مجموعات كاملة (مكياج + إكسسوارات + أظافر) بدلًا من العناصر الفردية."
              : "Shoppers instantly see how different products work together, boosting confidence in choices", //
          },
          {
            title: isRTL ? "المزج والتنسيق الفوري" : "Instant Mix & Match", //
            description: isRTL
              ? "يشجع العملاء على شراء مجموعات كاملة (مكياج + إكسسوارات + أظافر) بدلاً من عناصر فردية"
              : "Encourages customers to purchase complete sets (makeup + accessories + nails) instead of single items", //
          },
        ]}
        mainImages={{
          left: {
            width: "282px",
            height: "367px",
            src: "/images/gate/mix&match/left.png",
            left: "-75px",
            bottom: "-100px",
          },
          right: {
            width: "270px",
            height: "367px",
            src: "/images/gate/mix&match/right.png",
            bottom: "-50px",
            right: "-25px",
          },
          center: {
            width: "476px",
            height: "594px",
            src: "/images/gate/mix&match/center.png",
            top: "0px",
          },
        }}
        dict={{
          ...dict,
          makeupHub: {
            makeupKeyFeatures: {
              badge: "Features",
              title: "Why It Works",
              features: [],
            },
          },
        }}
        locale={locale}
      />

      {/* Build For Section */}
      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        subtitle={""}
        imageSrc="/images/gate/mix&match/built-for.jpg"
        cards={[
          {
            title: isRTL
              ? "علامات التجميل والإكسسوارات"
              : "Beauty & Accessory Brands", //
            description: isRTL
              ? "تتيح للعملاء تجربة دمج المكياج، المجوهرات، ألوان الشعر، العدسات وأنماط الأظافر في إطلالة واحدة."
              : "Allow customers to mix different makeup, jewelry, hair colors, lenses, and nails styles into one complete look", //
          },
          {
            title: isRTL
              ? "تجار التجزئة متعددي الفئات"
              : "Beauty & Lifestyle Influencers", //
            description: isRTL
              ? "زيادة البيع المتقاطع عبر السماح للعملاء بتصور كيفية عمل المنتجات معاً من مجموعات مختلفة."
              : "Create interactive content that inspires audiences with creative product combinations", //
          },
          {
            title: isRTL
              ? "خبراء المكياج والمصففين"
              : "Makeup Artists & Stylists", //
            description: isRTL
              ? "عرض إطلالات كاملة منسقة للعملاء بسهولة ودقة."
              : "Showcase coordinated beauty looks for clients with ease and precision", //
          },
          {
            title: isRTL ? "المتاجر الإلكترونية" : "E-commerce Stores", //
            description: isRTL
              ? "تمكن العملاء من تجربة ودمج منتجات متعددة قبل الشراء مما يؤدى إلى زيادة المبيعات."
              : "Boost sales by enabling shoppers to mix different beauty products and accessories before buying.", //
          },
        ]}
      />

      {/* Statistics Section */}
      <HubStatistic
        data={{
          title: isRTL ? "الإحصائيات الرئيسية" : "Key Statistics",
          statistics: [
            {
              percentage: "71%", //
              title: isRTL ? "من المتسوقين عبر الإنترنت" : "More Likely To Purchase", //
              description: isRTL
                ? "أكثر قابلية للشراء عند رؤية مظهر المنتجات مجتمعة في عرض واحد"
                : "When customers can see how multiple products look together", //
            },
            {
              percentage: "30%", //
              title: isRTL
                ? "زيادة في متوسط قيمة الطلب (AOV)"
                : "Higher Average Order Value", //
              description: isRTL
                ? "عند الجمع بين منتجات متعددة في إطلالة واحدة"
                : "when shoppers can purchase multiple items in a single styled look", //
            },
            {
              percentage: "+50%", //
              title: isRTL ? "زيادة في وقت الجلسة" : "Increase In Session Time", //
              description: isRTL
                ? "عبر المنصة عند استخدام أدوات المزج التفاعلية."
                : "When interactive mix-and-match tools are offered.", //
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

export default MixNMatchHubPageClient;
