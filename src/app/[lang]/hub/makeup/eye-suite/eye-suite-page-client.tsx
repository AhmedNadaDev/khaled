"use client";

import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface EyeSuitePageClientProps {
  dict: {
    makeupSuites: {
      eyeSuite: {
        title: string;
        subtitle: string;
        suiteName: string;
        carouselTitle: string;
        carouselDescription: string;
        slides?: Array<{
          key: string;
          title: string;
          subtitle: string;
          description: string;
        }>;
        suiteLines?: {
          title: string;
          features: Array<{
            title: string;
            description: string;
            color: string;
            position: string;
          }>;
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

const EyeSuitePageClient = ({ locale, dict }: EyeSuitePageClientProps) => {
  const isRTL = locale === "ar";

 const slides: SuiteCarouselSlide[] = [
  {
    key: "eyebrow",
    title: isRTL ? "تجربة الحواجب الافتراضية" : "Eyebrow VTO",
    subtitle: isRTL
      ? "شكل.. جدد.. حسن حواجبك"
      : "Shape. Define. Perfect Your Brows.",
    description: isRTL
      ? "مكن العملاء من تجربة أنماط وألوان وأشكال حواجب مختلفة تتناسب مع وجوهم تماماً."
      : "Let users try on eyebrow styles, shades, and shapes that match their face instantly. Whether it's a soft natural brow or a bold sculpted arch, this tool delivers hyper-realistic results tailored to each user.",
    link: "/hub/makeup/eye-suite/eyebrow",
    howItWorks: isRTL
      ? [
          "يحدد الذكاء الاصطناعي منطقة الحواجب",
          "يطابق الأنماط مع البنية العظمية الطبيعية",
          "يمكن للمستخدم التحكم في السمك والألوان",
          "تعمل التجربة بالكاميرا المباشرة أو الوسائط المرفوعة",
        ]
      : [
          "AI detects brow area",
          "AI aligns styles to match natural bone structure",
          "Users can toggle thickness and colors",
          "Works with live camera or uploaded selfie",
        ],
    keyFeatures: isRTL
      ? [
          "رسم خريطة الحاجب واكتشاف نقاط التماثل",
          "معاينة فورية لأنماط وألوان متعددة",
          "لا حاجة لتحميل تطبيق – تعمل عبر المتصفح",
        ]
      : [
          "Brow mapping and symmetry detection",
          "Instant preview of multiple shades and styles",
          "No app required, browser-based",
        ],
  },

  {
    key: "eyeshadow",
    title: isRTL ? "الافتراضيه ظلال العيون تجربة" : "Eyeshadow VTO",
    subtitle: isRTL
      ? "جرب كل الألوان فوراً"
      : "Try on Every Palette, Instantly",
    description: isRTL
      ? "من الدرجات الناعمة إلى الإطلالات السموكي الجريئة، مكن العملاء من معاينة أنماط مكياج العيون في ثوانٍ."
      : "From soft nudes to bold smokey glam, let users preview eyeshadow looks in seconds.",
    link: "/hub/makeup/eye-suite/eyeshadow",
    howItWorks: isRTL
      ? [
          "يقوم الذكاء الاصطناعي برسم خريطة للجفن لوضع الظلال بدقة",
          "تعمل التجربة مباشرة أو من خلال الصور",
          "دعم لتجربة ألوان متعددة",
        ]
      : [
          "AI maps eyelid contours for perfect shadow placement",
          "Try-on works live or from images",
          "Supports multi-shade palettes",
        ],
    keyFeatures: isRTL
      ? [
          "أنماط دمج قابلة للتعديل",
          "ألوان ولمسات متعددة للمنتجات",
          " متوافق مع جميع أشكال العيون",
          "مقارنة قبل وبعد جنباً إلى جنب",
        ]
      : [
          "Adjustable blending styles",
          "Inclusive of all eye shapes and skin tones",
          "Compare styles side-by-side",
        ],
  },

  {
    key: "eyeliner",
    title: isRTL ? "تجربة الآيلاينر الافتراضية" : "Eyeliner VTO",
    subtitle: isRTL
      ? "الرسمة المثالية.. كل مرة"
      : "The Perfect Line, Every Time",
    description: isRTL
      ? "مكن العملاء من تجربة أنماط آيلاينر مختلفة دون استخدام منتجات فعلية."
      : "Help users experiment with different eyeliner styles without using any actual products.",
    link: "/hub/makeup/eye-suite/eyeliner",
    howItWorks: isRTL
      ? [
          "يكتشف الذكاء الاصطناعي شكل الجفن ويطبق الخط بدقة عالية",
          "تجربة مباشرة عبر الكاميرا أو من خلال صورة",
          "دعم لأنماط متعددة",
        ]
      : [
          "AI detects eyelid shape and applies line with high precision",
          "Real-time try-on via camera or photo",
          "Supports different styles",
        ],
    keyFeatures: isRTL
      ? [
          "من الأنماط الطبيعية إلى العصرية",
          "تتبّع دقيق لخط الرموش",
          "",
        ]
      : [
          "Natural to editorial eyeliner styles",
          "Accurate lash-line tracking",
          "Fully browser-based",
        ],
  },

  {
    key: "mascara",
    title: isRTL ? "تجربة الماسكارا الافتراضية" : "Mascara VTO",
    subtitle: isRTL
      ? "حسن مظهر عينيك بكل سهولة"
      : "Enhance your eyes look — Virtually",
    description: isRTL
      ? "أظهر للعملاء كيف تؤثر تركيبات الماسكارا المختلفة على الرموش بشكل فوري وتفاعلي."
      : "Show customers how different mascara formulas impact their lashes instantly and interactively.",
    link: "/hub/makeup/eye-suite/mascara",
    howItWorks: isRTL
      ? [
          "يحسّن الذكاء الاصطناعي شكل الرموش الحقيقي بناءً على شكل العين",
          "يحاكي تأثير الالتفاف والكثافة في الوقت الفعلي",
          "تعمل عبر الفيديو المباشر أو الوسائط المرفوعة",
        ]
      : [
          "AI enhances real lashes based on eye shape",
          "Simulates curl and volume in real time",
          "Works with live video or uploaded media",
        ],
    keyFeatures: isRTL
      ? [
          "معاينة أنماط مختلفة من الماسكارا",
          "محاكاة الإضاءة الديناميكية لمظهر واقعي",
          "دعم الفيديو المباشر أو الوسائط المرفوعة",
        ]
      : [
          "Preview different finishes",
          "Dynamic lighting adaptation for realism",
          "Works with live video or uploaded media",
        ],
  },

  {
    key: "lashes",
    title: isRTL ? "تجربة الرموش الاصطناعية الافتراضية" : "Lashes VTO",
    subtitle: isRTL
      ? "جرب أي نمط رموش قبل الشراء"
      : "Try On Any Lash Style Before You Buy",
    description: isRTL
      ? "مكن العملاء من تجربة الرموش في ثوانٍ باستخدام الكاميرا أو صورة شخصية فقط."
      : "Let your customers try on lashes in seconds, using only a camera or selfie.",
    link: "/hub/makeup/eye-suite/lashes",
    howItWorks: isRTL
      ? [
          "يحدد الذكاء الاصطناعي خط الرموش وحجم العين لوضع الرموش بدقة",
          "يمكن التبديل بين أنماط مختلفة",
          "تعمل عبر جميع أشكال العيون",
        ]
      : [
          "AI maps lash line and eye size for realistic lash application",
          "Users can switch between different lash styles",
          "Works across all eye shapes",
        ],
    keyFeatures: isRTL
      ? [
          "عرض دقيق لحجم وكثافة الرموش",
          "مجموعة واسعة من أنماط الرموش",
          "خاصية الحفظ والمشاركة للمحتوى الاجتماعي",
        ]
      : [
          "Accurate rendering of lash volume and curl",
          "Choose from wide variety of lashes",
          "Save/share feature for UGC and social media",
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
        suiteName={isRTL ? "العيون" : "Eye"}
        title={
          isRTL
            ? "كل ما يحتاجه عملائك لتعزيز مظهر عيونهم في مكان واحد"
            : "Everything Your Customers Need To Elevate Their Eye Look In One Place"
        }
        description={
          isRTL
            ? "يستخدم جناح العيون الذكاء الاصطناعي والواقع المعزز لتمكين المستخدمين من تجربة مكياج العيون في الوقت الفعلي، مما يعزز التفاعل والمبيعات من خلال تجربة تفاعلية وآمنة."
            : "The Eyes Suite lets users try on complete eye looks in real time, boosting engagement and sales for beauty brands through a seamless, interactive experience."
        }
          video="/videos/eye-hub.mp4"
      
        dict={dict}
        locale={locale}
      />
      <SuiteCarousel
        slidesProp={slides}
        title={
          isRTL
            ? "رحلة مكياج العيون المتكاملة"
            : "Your Complete Eye Makeup Journey"
        }
        description={
          isRTL
            ? "جناح مدعوم بالذكاء الاصطناعي والواقع المعزز لتجارب مكياج عيون افتراضية سلسة"
            : "Lets customers try brows, eyeshadow, eyeliner, lashes, and mascara in one seamless tool."
        }
        dict={dict}
        locale={locale}
      />
      <SuiteLines
        dict={dict}
        title={
          isRTL
            ? "لماذا يعد جناح العيون مثالي لعلامات الجمال الحديثة؟"
            : "Eyes Suite Empowers Modern Beauty Brands"
        }
        imageSrc="/images/face2.png"
        items={[
          {
            title: isRTL ? "مكياج عيون شامل" : "All-in-One Eye Makeup",
            description: isRTL
              ? "دع العملاء يجربون منتجات عيون مختلفة في أداة واحدة."
              : "Let customers try different eye products in one tool.",
            color: "#A44C58",
            position: "left",
          },
          {
            title: isRTL ? "يعزز المبيعات" : "Boosts Sales",
            description: isRTL
              ? "من خلال زيادة التحويلات والتفاعل."
              : "By Increasing conversions and engagement.",
            color: "#D67C4E",
            position: "right",
          },
          {
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "ساعد المتسوقين على اختيار النمط الصحيح من المرة الأولى، في كل مرة."
              : "Help shoppers pick the right style first time, every time.",
            color: "#F3B556",
            position: "left",
          },
          {
            title: isRTL ? "يحفز المحتوى" : "Drives UGC",
            description: isRTL
              ? "يشجع على محتوى قابل للمشاركة وجاهز للمؤثرين."
              : "Encourages shareable, influencer-ready content.",
            color: "#F7EC6F",
            position: "right",
          },
          {
            title: isRTL ? "رؤى ذكية" : "Smart Insights",
            description: isRTL
              ? "تتبع الاتجاهات والتفضيلات لتوجيه قرارات المنتج والتسويق."
              : "Track trends and preferences to guide product and marketing decisions.",
            color: "#7CF79D",
            position: "left",
          },
          {
            title: isRTL ? "سهولة التكامل" : "Easy Integration",
            description: isRTL
              ? "يعمل مع المواقع، التطبيقات، والمرايا الذكية."
              : "Works with sites, apps, and smart mirrors.",
            color: "#62B5D1",
            position: "right",
          },
        ]}
      />
      <TechLaunchSection dict={dict} locale={locale} customBg="#040712" />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyeSuitePageClient;
