"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface HeadAccessoriesSuitePageClientProps {
  dict: {
    headAccessoriesSuite: {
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

const HeadAccessoriesSuitePageClient = ({
  dict,
  locale,
}: HeadAccessoriesSuitePageClientProps) => {
  const isRTL = locale === "ar";

const slides: SuiteCarouselSlide[] = [
  {
    key: "hats",
    title: isRTL ? "تجربة القبعات الافتراضية" : "Hats VTO",
    subtitle: isRTL
      ? "أناقة تناسب كل إطلالة"
      : "Visual elegance that fits every look",
    description: isRTL
      ? "تسمح هذه التقنية للمستخدم بتجربة القبعات المختلفة ورؤيتها بزاوية واقعية على الرأس."
      : "This technology allows users to try on different hat styles, with realistic positioning",
    keyFeatures: isRTL
      ? [
          "تجربة مخصصة لشكل الرأس وتسريحته",
          "دعم شامل لأشكال القبعات المختلفة",
          "لا حاجة لتحميل تطبيق",
        ]
      : [
          "Personalized experience for each head shape",
          "Full support for various hat styles",
          "No app download required",
        ],
    howItWorks: isRTL
      ? [
          "تتعرف التقنية على الرأس وتسريحة الشعر بدقة",
          "تعرض القبعة بتفاعل مرئي مباشر",
          "التبديل بين أشكال القبعات المختلفة",
        ]
      : [
          "Hats are rendered instantly for a live preview",
          "Easy switch between different styles",
        ],
    video: "/videos/head-hats.mp4",
    link: "/hub/accessories/head-accessories-suite/hats",
  },

  {
    key: "headbands",
    title: isRTL ? "تجربة ربطات الرأس الافتراضية" : "Headbands VTO",
    subtitle: isRTL
      ? "تفاصيل بسيطة تصنع الفرق"
      : "Simple details that make a difference",
    description: isRTL
      ? "تتيح للمستخدمين تجربة أنواع مختلفة من ربطات الرأس بشكل مباشر، مع إبراز مدى توافقها مع ملامح الوجه والشعر."
      : "Users can try on various headbands, and see how the design and color complement their hairstyle",
    keyFeatures: isRTL
      ? [
          "تناغم طبيعي مع شكل الشعر والوجه",
          "تجربة مرنة من الصور أو الكاميرا",
          "دعم لتغيير الألوان والخامات",
        ]
      : [
          "Natural harmony with hair and facial features",
          "Flexible usage via photo or live camera",
          "Full control over colors and textures",
        ],
    howItWorks: isRTL
      ? [
          "تعتمد على تحليل شكل الرأس وخط الشعر",
          "عرض فوري لربطة الرأس بدقة تامة",
          "يمكن التبديل بين أنماط وخامات متنوعة",
        ]
      : [
          "Analyzes head shape and hairline",
          "Real-time rendering of the headband with high precision",
        ],
    video: "/videos/head-headbands.mp4",
    link: "/hub/accessories/head-accessories-suite/headbands",
  },

  {
    key: "tiaras",
    title: isRTL ? "تجربة التيجان الافتراضية" : "Tiaras VTO",
    subtitle: isRTL
      ? "أضف لمسة فخامة إلى كل لحظة"
      : "Add a royal touch to any moment",
    description: isRTL
      ? "تمكّن هذه التقنية المستخدم من استعراض مجموعة من التيجان الافتراضية على الرأس بشكل واقعي، مع توافق كامل مع شكل الوجه وتسريحة الشعر."
      : "Enables users to try on a wide range of virtual tiaras, from classic elegance to trendy styles",
    keyFeatures: isRTL
      ? [
          "محاكاة واقعية على مختلف تسريحات الشعر",
          "أداء لحظي بدون تأخير",
          "متجاوبة مع الكاميرا أو الصور والفيديوهات",
        ]
      : [
          "Realistic fit across various hairstyles",
          "Instant, lag-free performance",
          "Works with live camera, photos, or videos",
        ],
    howItWorks: isRTL
      ? [
          "يتعرّف الذكاء الاصطناعي على ملامح الوجه ومحيط الرأس",
          "يُعرض التاج بتقنية ثلاثية الأبعاد بدقة محاذاة عالية",
          "يمكن التبديل بين أنماط متعددة من التصاميم",
        ]
      : [
          "AI detects facial features and head shape",
          "Tiaras are displayed in 3D with precise alignment",
        ],
    video: "/videos/head-tiaras.mp4",
    link: "/hub/accessories/head-accessories-suite/tiaras",
  },

  {
    key: "royal-tiaras",
    title: isRTL ? "تجربة التيجان الملكية الافتراضية" : "Royal Tiaras VTO",
    subtitle: isRTL
      ? "أضف لمسة ملكية إلى كل إطلالة"
      : "Add a royal touch to every look",
    description: isRTL
      ? "تتيح هذه التقنية للمستخدمين تجربة مجموعة واسعة من التيجان الافتراضية، من القطع الاحتفالية الأنيقة إلى التصاميم الجريئة اللافتة."
      : "Users can explore a wide variety of royal tiaras virtually.",
    keyFeatures: isRTL
      ? [
          "محاكاة واقعية للارتفاع والبنية والمقاس",
          "إضاءة طبيعية وتأثيرات حقيقية",
          "أداء فوري دون تأخير",
          "تعمل عبر الكاميرا المباشرة أو الوسائط المرفوعة",
        ]
      : [
          "Realistic structure and sizing",
          "Natural lighting effects",
          "Instant performance",
        ],
    howItWorks: isRTL
      ? [
          "يكتشف الذكاء الاصطناعي ملامح الوجه وتفاصيل شكل الرأس",
          "يتم عرض التيجان بمقياس دقيق وموضع صحيح",
          "يمكن للمستخدمين التبديل بين عدة أنماط",
        ]
      : [
          "AI detects facial features",
          "Precise 3D positioning",
        ],
    video: "/videos/head-royal-tiaras.mp4",
    link: "/hub/accessories/head-accessories-suite/royal-tiaras",
  },

  {
    key: "caps",
    title: isRTL ? "تجربة الكابات الافتراضية" : "Caps VTO",
    subtitle: isRTL
      ? "اختَر كل كاب بالمقاس المثالي"
      : "Choose the perfect fit",
    description: isRTL
      ? "تتيح هذه التقنية للمستخدمين تجربة مجموعة متنوعة من الكابات الافتراضية، مع مقاس دقيق ومحاذاة مثالية مع الرأس."
      : "Users can try different caps virtually with perfect alignment.",
    keyFeatures: isRTL
      ? [
          "مقاس دقيق لمختلف أحجام الرؤوس",
          "خامات واقعية وتكيف طبيعي مع الظلال",
          "أداء فوري دون تأخير",
          "تعمل عبر الكاميرا المباشرة أو الوسائط المرفوعة",
        ]
      : [
          "Accurate sizing for various head shapes",
          "Realistic materials",
          "Instant performance",
        ],
    howItWorks: isRTL
      ? [
          "يكتشف الذكاء الاصطناعي شكل الرأس وموضع الوجه",
          "عرض الكابات بمقياس حقيقي مع التحكم في زاوية الميل",
          "التبديل بين عدة أنماط في الوقت الفعلي",
        ]
      : [
          "AI detects head position",
          "Real-time rendering with angle control",
        ],
    video: "/videos/head-caps.mp4",
    link: "/hub/accessories/head-accessories-suite/caps",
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
        video="/videos/head-tiaras.mp4"
        dict={dict}
        locale={locale}
        suiteName={dict.headAccessoriesSuite.suiteName}
        title={dict.headAccessoriesSuite.title}
        description={dict.headAccessoriesSuite.subtitle}
      />
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "اجعل اختيار الإكسسوارات أكثر شخصية"
            : "Make accessory selection more personalized"
        }
        description={
          isRTL
            ? "شجع عملائك على تجربة إكسسوارات الرأس المختلفة افتراضياً، في الوقت الفعلي"
            : "Encourage your customers to virtually try on various head accessories, in real-time"
        }
      />
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "لماذا يعتبر جناح إكسسوارات الرأس مثالي لعلامتك التجارية؟"
            : "Head Accessories Suite Empowers Modern Brands"
        }
        items={[
          {
            title: isRTL ? "توفير الوقت والتكلفة" : "Save Time & Cost",
            description: isRTL
              ? "استبدال التجارب المادية بمعاينات رقمية"
              : "Replace physical trials with digital previews",
            color: "#A44C58",
          },
          {
            title: isRTL ? "زيادة التفاعل" : "Increases engagement",
            description: isRTL
              ? "يبقي المتسوقين يستكشفون الأنماط والخيارات لفترة أطول"
              : "Keeps shoppers exploring styles and options for longer",
            color: "#D67C4E",
          },
          {
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "مرئيات دقيقة تمنع عدم التطابق"
              : "Accurate visuals prevent mismatches",
            color: "#F3B556",
          },
          {
            title: isRTL ? "مخصصة" : "Personalized",
            description: isRTL
              ? "يرى العملاء بالضبط كيف ستبدو الإكسسوارات عليهم"
              : "Customers see exactly how accessories will look on them",
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "رؤى ذكية" : "Smart Insights",
            description: isRTL
              ? "تكشف التحليلات عن التفضيلات والاتجاهات لاتخاذ قرارات أفضل"
              : "Analytics reveal preferences and trends for better decision-making",
            color: "#7CF79D",
          },
          {
            title: isRTL ? "سهولة التكامل" : "Easy Integration",
            description: isRTL
              ? "يعمل مع المواقع، التطبيقات، والمرايا الذكية"
              : "Works with sites, apps, and smart mirrors",
            color: "#62B5D1",
          },
        ]}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HeadAccessoriesSuitePageClient;
