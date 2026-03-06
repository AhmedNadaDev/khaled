"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface FaceAccessoriesSuitePageClientProps {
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

const FaceAccessoriesSuitePageClient = ({
  dict,
  locale,
}: FaceAccessoriesSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "earrings",
      title: isRTL ? "تجربة الأقراط الافتراضية" : "Earrings VTO",
      subtitle: isRTL
        ? "جرب الأقراط بدقة مثالية"
        : "Try On Earrings With Perfect Precision",
      description: isRTL
        ? "غيّر تجربة تسوق المجوهرات باستخدام تقنية التجربة الافتراضية للأقراط. دع المستخدمين يجربون أنماط وأحجام ومواد مختلفة للعثور على ما يناسبهم تماماً بنتائج واقعية للغاية."
        : "Transform your jewelry shopping with AI-powered Earrings VTO technology. Let users experiment with different earring styles, sizes, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/earrings.gif",
      link: "/tech/earrings",
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي مكان شحمة الأذن ويحاذيها بدقة",
            "يتم عرض الأقراط بتقنية ثلاثية الأبعاد واقعية",
            "يمكن تبديل النمط والمواد فوراً",
          ]
        : [
            "AI maps and aligns the earlobe precisely",
            "Earrings are rendered in lifelike 3D",
            "Style and material can be switched instantly",
          ],
    },
    {
      key: "glasses",
      title: isRTL ? "تجربة النظارات الافتراضية" : "Glasses VTO",
      subtitle: isRTL
        ? "اعثر على الإطار المثالي فوراً"
        : "Find Your Perfect Frame Match Instantly",
      description: isRTL
        ? "غيّر تجربة تسوق النظارات باستخدام تقنية التجربة الافتراضية. دع المستخدمين يجربون أنماط إطارات وأشكال وألوان مختلفة للعثور على ما يناسبهم تماماً بنتائج واقعية للغاية."
        : "Transform your eyewear shopping with AI-powered Glasses VTO technology. Let users experiment with different frame styles, shapes, and colors to find their perfect match with ultra-realistic results.",
      image: "/images/hub/glasses.gif",
      link: "/tech/glasses",
      howItWorks: isRTL
        ? [
            "يتم تحليل أبعاد الوجه لمحاذاة دقيقة",
            "تظهر النظارات بعرض عالي الدقة والواقعية",
            "تبديل سلس بين الموديلات المختلفة والمقارنة بينها",
            "يعمل عبر الكاميرا المباشرة أو الصور المحملة أو الفيديو",
          ]
        : [
            "Facial dimensions are analyzed for precise alignment",
            "Glasses appear with high-fidelity rendering",
            "Seamless switching between different models and comparisons",
            "Works via live camera or uploaded selfies/videos",
          ],
    },
    {
      key: "sun-glasses",
      title: isRTL ? "تجربة النظارات الشمسية الافتراضية" : "Sunglasses VTO",
      subtitle: isRTL
        ? "اعثر على النظارات الشمسية المثالية"
        : "Find Your Perfect Sunglasses Match",
      description: isRTL
        ? "غيّر تجربة تسوق النظارات باستخدام تقنية التجربة الافتراضية للنظارات الشمسية. دع المستخدمين يجربون أنماط وأشكال وألوان مختلفة للعثور على ما يناسبهم تماماً بنتائج واقعية للغاية."
        : "Transform your eyewear shopping with AI-powered Sunglasses VTO technology. Let users experiment with different sunglass styles, shapes, and colors to find their perfect match with ultra-realistic results.",
      image: "/images/hub/sunglasses.gif",
      link: "/tech/sun-glasses",
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي ملامح الوجه بدقة",
            "تظهر النظارات الشمسية بتقنية ثلاثية الأبعاد مباشرة على وجه المستخدم",
            "يمكن للمستخدمين التبديل بسهولة بين الأنماط المختلفة",
            "يعمل عبر الكاميرا المباشرة أو الصور المحملة أو الفيديو",
          ]
        : [
            "AI detects facial features with precision",
            "Sunglasses appear in 3D directly on the user’s face",
            "Users can easily switch between different styles",
            "Works via live camera or uploaded selfies/videos",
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
        suiteName={dict.faceAccessoriesSuite.suiteName}
        title={dict.faceAccessoriesSuite.title}
        description={dict.faceAccessoriesSuite.subtitle}
      />
      <SuiteCarousel
        slidesProp={slides}
        title={
          isRTL
            ? "إكسسوارات افتراضية، تأثير حقيقي"
            : "Virtual Accessories, Real Impact."
        }
        description={
          isRTL
            ? "دع عملائك يعاينون النظارات الشمسية والنظارات الطبية والأقراط في تجربة رقمية سلسة واحدة"
            : "Let your customers preview sunglasses, eyewear, and earrings in one seamless digital experience"
        }
      />
      <SuiteLines dict={dict.faceAccessoriesSuite} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default FaceAccessoriesSuitePageClient;
