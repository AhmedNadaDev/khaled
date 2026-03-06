"use client";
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

const EyeSuitePageClient = ({ dict, locale }: EyeSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "eyeliner",
      title: isRTL ? "تجربة كحل العيون الافتراضية" : "Eyeliner VTO",
      subtitle: isRTL
        ? "الخط المثالي في كل مرة"
        : "The Perfect Line, Every Time",
      description: isRTL
        ? "ساعد المستخدمين على تجربة أنماط كحل مختلفة دون استخدام أي منتج"
        : "Help users experiment with different eyeliner styles without using any product",
      image: "/images/eyeliner.gif",
      link: "/hub/makeup/eye-suite/eyeliner",
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي شكل الجفن ويطبق الخط بدقة عالية",
            "تجربة فورية عبر الكاميرا أو الصورة",
            "يدعم أنماط مختلفة",
          ]
        : [
            "AI detects eyelid shape and applies line with high precision",
            "Real-time try-on via camera or photo",
            "Supports different styles",
          ],
    },
    {
      key: "eyebrow",
      title: isRTL ? "تجربة الحواجب الافتراضية" : "Eyebrow VTO",
      subtitle: isRTL
        ? "شكل، حدد، وحسن حواجبك"
        : "Shape. Define. Perfect Your Brows",
      description: isRTL
        ? "دع المستخدمين يجربون كثافة لون الحواجب وظلالها وأشكالها التي تتناسب مع وجههم فوراً"
        : "Let users try on eyebrow color intensities, shades, and shapes that match their face instantly",
      image: "/images/eyebrow.gif",
      link: "/hub/makeup/eye-suite/eyebrow",
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي منطقة الحاجب",
            "يحاذي الذكاء الاصطناعي الأنماط لتتناسب مع بنية العظام الطبيعية",
            "يمكن للمستخدمين تغيير السماكة والألوان",
            "يعمل مع الكاميرا المباشرة أو صورة سيلفي محملة",
          ]
        : [
            "AI detects brow area",
            "AI aligns styles to match natural bone structure",
            "Users can toggle thickness and colors",
            "Works with live camera or uploaded selfie",
          ],
    },
    {
      key: "eyeshadow",
      title: isRTL ? "تجربة ظلال العيون الافتراضية" : "Eyeshadow VTO",
      subtitle: isRTL
        ? "جرب كل مجموعة ألوان فوراً"
        : "Try on Every Palette, Instantly",
      description: isRTL
        ? "من الألوان الطبيعية الهادئة إلى السموكي الجريء، دع المستخدمين يعاينون مظاهر ظلال العيون فوراً"
        : "From soft nudes to bold smokey glam, let users preview eyeshadow looks instantly",
      image: "/images/eyeshadow.gif",
      link: "/hub/makeup/eye-suite/eyeshadow",
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي ملامح الجفن لوضع الظل بشكل مثالي",
            "تعمل التجربة مباشرة أو من الصور",
            "يدعم لوحات متعددة الظلال",
          ]
        : [
            "AI maps eyelid contours for perfect shadow placement",
            "Try-on works live or from images",
            "Supports multi-shade palettes",
          ],
    },
    {
      key: "mascara",
      title: isRTL ? "تجربة الماسكارا الافتراضية" : "Mascara VTO",
      subtitle: isRTL
        ? "عزز مظهر عينيك - افتراضياً"
        : "Enhance your eyes look — Virtually",
      description: isRTL
        ? "أظهر للعملاء كيف تؤثر تركيبات الماسكارا المختلفة على رموشهم فوراً"
        : "Show customers how different mascara formulas impact their lashes instantly ",
      image: "/images/mascara.gif",
      link: "/hub/makeup/eye-suite/mascara",
      howItWorks: isRTL
        ? [
            "يحسن الذكاء الاصطناعي الرموش الحقيقية بناءً على شكل العين",
            "يحاكي الانحناء والكثافة في الوقت الفعلي",
            "يعمل مع الفيديو المباشر أو الوسائط المحملة",
          ]
        : [
            "AI enhances real lashes based on eye shape",
            "Simulates curl and volume in real time",
            "Works with live video or uploaded media",
          ],
    },
    {
      key: "lashes",
      title: isRTL ? "تجربة الرموش الافتراضية" : "Lashes VTO",
      subtitle: isRTL
        ? "جرب أي نمط رموش قبل الشراء"
        : "Try On Any Lash Style Before You Buy",
      description: isRTL
        ? "دع عملائك يجربون الرموش في ثوانٍ، باستخدام الكاميرا المباشرة أو صورة سيلفي"
        : "Let your customers try on lashes in seconds, using live camera or a selfie",
      image: "/images/lashes.gif",
      link: "/hub/makeup/eye-suite/lashes",
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي خط الرموش وحجم العين لتطبيق واقعي للرموش",
            "يمكن للمستخدمين التبديل بين رموش فردية مختلفة",
            "يعمل عبر جميع أشكال العيون",
          ]
        : [
            "AI maps lash line and eye size for realistic lash application",
            "Users can switch between individual different lashes",
            "Works across all eye shapes",
          ],
    },
  ];

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        dict={dict}
        suiteName={dict.makeupSuites.eyeSuite.suiteName}
        title={dict.makeupSuites.eyeSuite.title}
        description={dict.makeupSuites.eyeSuite.subtitle}
        image="/images/hub/2.gif"
      />
      <SuiteCarousel
        slidesProp={slides}
        dict={dict.makeupSuites.eyeSuite}
        locale={locale}
        title={dict.makeupSuites.eyeSuite.carouselTitle}
        description={dict.makeupSuites.eyeSuite.carouselDescription}
      />
      <SuiteLines dict={dict.makeupSuites.eyeSuite} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} customBg="#040712" />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyeSuitePageClient;
