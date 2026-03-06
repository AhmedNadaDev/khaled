"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface HandAccessoriesSuitePageClientProps {
  dict: {
    faceAccessoriesSuite: {
      title: string;
      subtitle: string;
      suiteName: string;
      carousel?: {
        title?: string;
        description?: string;
        slides?: Array<{
          key: string;
          title: string;
          subtitle?: string;
          description: string;
          image?: string;
          link?: string;
        }>;
        buttons?: {
          explore?: string;
          details?: string;
        };
      };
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

const HandAccessoriesSuitePageClient = ({
  dict,
  locale,
}: HandAccessoriesSuitePageClientProps) => {
  const isRTL = locale === "ar";

 const slides: SuiteCarouselSlide[] = [
  {
    key: "watches",
    title: isRTL ? "تجربة الساعات الافتراضية" : "Watches VTO",
    subtitle: isRTL
      ? "الدقة تبدأ بنظرة"
      : "Precision starts with a glance",
    description: isRTL
      ? "تتيح هذه التقنية للمستخدم تجربة تصميمات متنوعة من الساعات على المعصم، مع محاكاة دقيقة لشكل الساعة ولونها."
      : "This feature allows users to try on a variety of watch styles on their wrist, with realistic simulation of color and material.",
    video: "/videos/hand-watches.mp4",
    link: "/hub/accessories/hand-accessories-suite/watches",
    keyFeatures: isRTL
      ? [
          "محاكاة فورية لحجم وتصميم الساعة",
          "أداء سريع وواقعي عبر الكاميرا أو الصورة",
          "دعم لكافة أنواع الساعات: كلاسيكية، ذكية، رياضية",
        ]
      : [
          "Real-time simulation",
          "Lightning-fast performance via camera or photo",
          "Supports all styles: classic, smart, sport",
        ],
    howItWorks: isRTL
      ? [
          "يتعرف الذكاء الاصطناعي على شكل المعصم بدقة",
          "تُعرض الساعة بتقنية ثلاثية الأبعاد واقعية",
          "يمكن التبديل بين التصاميم والألوان",
        ]
      : [
          "AI accurately detects wrist shape and dimensions",
          "Watches are rendered in lifelike 3D on the wrist",
          "Users can instantly switch between styles and colors",
        ],
  },
  {
    key: "bracelets",
    title: isRTL ? "تجربة الأساور الافتراضية" : "Bracelets VTO",
    subtitle: isRTL ? "إحساس أنيق في كل حركة" : "Elegance, in every movement",
    description: isRTL
      ? "توفر هذه التجربة للمستخدم إمكانية تجربة أساور مختلفة بشكل تفاعلي وواقعي."
      : "This feature enables users to virtually try on various bracelet styles in a responsive and lifelike way.",
    video: "/videos/hand-bracelets.mp4",
    link: "/hub/accessories/hand-accessories-suite/bracelets",
    keyFeatures: isRTL
      ? [
          "محاكاة طبيعية تتماشى مع حركة اليد",
          "دعم لعدد كبير من الاشكال والخامات",
          "لا حاجة لتنزيل تطبيق، يعمل من المتصفح",
        ]
      : [
          "Natural simulation that moves with the hand",
          "Supports various sizes, textures, and designs",
          "No app required, works instantly in browser",
        ],
    howItWorks: isRTL
      ? [
          "تحليل شكل المعصم وحركته باستخدام الذكاء الاصطناعي",
          "عرض تفاعلي للأساور في وضع ثابت أو أثناء الحركة",
          "التبديل الفوري بين الألوان والتصاميم",
        ]
      : [
          "AI analyzes wrist shape and movement",
          "Real-time bracelet visualization, even while moving",
          "Instant switching between materials and styles",
        ],
  },
  {
    key: "bangles",
    title: isRTL ? "تجربة الأساور الدائرية الافتراضية" : "Bangles VTO",
    subtitle: isRTL ? "أناقة جريئة بتصميم دائرى" : "Bold, circular elegance",
    description: isRTL
      ? "تتيح هذه التقنية للمستخدم تجربة الأساور الدائرية (البانجل) بتصاميمها المختلفة مع عرض دقيق لها وتفاعلها مع المعصم."
      : "This experience allows users to try on bangles of all styles with precise visual alignment and movement.",
    video: "/videos/hand-bangles.mp4",
    link: "/hub/accessories/hand-accessories-suite/bangles",
    keyFeatures: isRTL
      ? [
          "تجربة تفاعلية متكاملة",
          "محاكاة دقيقة للحجم والحركة",
          "مناسبة لمختلف مقاسات المعصم",
        ]
      : [
          "Immersive and interactive experience",
          "Accurate fit and movement simulation",
          "Ideal for all wrist sizes",
        ],
    howItWorks: isRTL
      ? [
          "يقوم الذكاء الاصطناعي بمحاذاة البانجل مع المعصم",
          "عرض ثلاثي الأبعاد للحركة والانعكاسات",
          "تبديل سهل بين الاشكال والخامات",
        ]
      : [
          "AI aligns the bangle to wrist position and motion",
          "3D rendering shows reflections, sizing, and fit",
          "Easy switching between shapes and finishes",
        ],
  },
  {
    key: "rings",
    title: isRTL ? "تجربة الخواتم الافتراضية" : "Rings VTO",
    subtitle: isRTL ? "خيار مثالي في لحظة" : "Your perfect choice, in a click",
    description: isRTL
      ? "تمكن هذه التجربة المستخدم من تجربة الخواتم بمختلف أشكالها مع توافق دقيق مع حركة اليد والإصبع."
      : "This feature allows users to try on rings in different shapes and styles, with precise alignment to the finger and realistic materials and lighting.",
    video: "/videos/hand-rings.mp4",
    link: "/hub/accessories/hand-accessories-suite/rings",
    keyFeatures: isRTL
      ? [
          "تجربة واقعية مع حركة اليد",
          "دعم لتعدد التصاميم والخامات",
          "إمكانية حفظ أو مشاركة الإطلالة",
        ]
      : [
          "Realistic rendering that moves with the hand",
          "Wide variety of ring styles and materials",
          "Save or share the final look",
        ],
    howItWorks: isRTL
      ? [
          "تحديد شكل الإصبع بدقة",
          "عرض الخاتم بتقنية ثلاثية الأبعاد وتفاعل لحظي",
          "التبديل بين الأنواع والخامات المختلفة بسهولة",
        ]
      : [
          "AI detects finger shape and skin tone with precision",
          "Rings are applied in real-time 3D with lifelike detail",
          "Easy switching between designs and metals",
        ],
  },
];


  return (
    <div
      className={`bg-nova-dark text-nova-text-light min-h-screen ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="absolute inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        video="/videos/hand-bangles.mp4"
        dict={dict}
        locale={locale}
        suiteName={isRTL ? "إكسسوارات " : "Hand Accessories"}
        tagText={isRTL ? "اليد  " : " "} 
        title={
          isRTL
            ? "تفاصيل راقية تنبض بالحياة, في تجربة افتراضية تلامس الواقع."
            : "Refined details, brought to life through immersive virtual try-on"
        }
        description={
          isRTL
            ? "تجربة افتراضية تفاعلية وشخصية تتيح للمستخدم تجربة الساعات، الأساور، الأساور الدائرية، والخواتم بطريقة واقعية عبر الكاميرا المباشرة أو الصور والفيديوهات."
            : "The Hand Accessories Suite offers a hyper-realistic, interactive try-on for watches, bracelets, bangles, and rings, via live camera, photo, or video, delivering a luxury shopping experience without physical trials"
        }
      />
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "فخامة في متناول اليد، افتراضياً"
            : "Luxury on Hand, Virtually"
        }
        description={
          isRTL
            ? "دع عملائك يستكشفون الساعات والمجوهرات بمعاينات رقمية نابضة بالحياة"
            : "Let your customers explore timepieces and jewelry with lifelike digital previews"
        }
      />
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "لماذا يعتبر جناح إكسسوارات اليد مثالي لعلامتك التجارية؟"
            : "Neck Accessories Suite Empowers Modern Brands"
        }
        items={[
          {
            title: isRTL ? "توفير الوقت والتكلفة" : "Save Time & Cost",
            description: isRTL
              ? "استبدال التجارب المادية بمعاينات رقمية"
              : "Replaces physical trials with digital previews.", //
            color: "#A44C58",
          },
          {
            title: isRTL ? "تعزيز المبيعات" : "Boosts Sales",
            description: isRTL
              ? "زيادة التحويلات والتفاعل."
              : "Increases conversions and engagement.", //
            color: "#D67C4E",
          },
          {
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "العرض الواقعي يساعد في ضمان الأسلوب والمقاس الصحيح."
              : "True-to-life rendering helps ensure the right style and fit.", //
            color: "#F3B556",
          },
          {
            title: isRTL ? "تفاعل أعلى" : "Higher Engagement",
            description: isRTL
              ? "تشجع المتسوقين على استكشاف المزيد من الأنماط والمجموعات."
              : "Encourages shoppers to explore more styles and combinations.", //
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "مخصصة" : "Personalized",
            description: isRTL
              ? "تتيح للعملاء تجربة الإكسسوارات على أنفسهم في الوقت الفعلي."
              : "Lets customers try accessories on themselves in real time.", //
            color: "#7CF79D",
          },
          {
            title: isRTL ? "سهولة التكامل" : "Easy Integration",
            description: isRTL
              ? "تعمل مع المواقع، التطبيقات، والمرايا الذكية."
              : "Works with sites, apps, and smart mirrors.", //
            color: "#62B5D1",
          },
        ]}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HandAccessoriesSuitePageClient;
