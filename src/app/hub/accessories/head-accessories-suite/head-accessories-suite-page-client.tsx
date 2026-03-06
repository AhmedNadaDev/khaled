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
        ? "جرب القبعات بدقة مثالية"
        : "Try On Hats With Perfect Precision",
      description: isRTL
        ? "غيّر تجربة تسوق القبعات باستخدام تقنية التجربة الافتراضية المدعومة بالذكاء الاصطناعي. دع المستخدمين يجربون أنماط وأحجام ومواد مختلفة للعثور على القبعة المثالية بنتائج واقعية للغاية."
        : "Transform your hat shopping with AI-powered Hats VTO technology. Let users experiment with different hat styles, sizes, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/2.gif",
      link: "/tech/hats",
      howItWorks: isRTL
        ? [
            "تجربة مخصصة لكل شكل رأس",
            "دعم كامل لمختلف أنماط القبعات",
            "لا يتطلب تنزيل تطبيق",
          ]
        : [
            "Personalized experience for each head shape",
            "Full support for various hat styles",
            "No app download required",
          ],
    },
    {
      key: "headbands",
      title: isRTL ? "تجربة عصابات الرأس الافتراضية" : "Headbands VTO",
      subtitle: isRTL
        ? "اعثر على عصابة الرأس المثالية"
        : "Find Your Perfect Headband Match",
      description: isRTL
        ? "غيّر تجربة تسوق عصابات الرأس باستخدام تقنية التجربة الافتراضية. دع المستخدمين يجربون أنماط وألوان ومواد مختلفة للعثور على ما يناسبهم تماماً بنتائج واقعية للغاية."
        : "Transform your headband shopping with AI-powered Headbands VTO technology. Let users experiment with different headband styles, colors, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/2.gif",
      link: "/tech/headbands",
      howItWorks: isRTL
        ? [
            "تناغم طبيعي مع الشعر وملامح الوجه",
            "استخدام مرن عبر الصور أو الكاميرا المباشرة",
            "تحكم كامل في الألوان والأنسجة",
          ]
        : [
            "Natural harmony with hair and facial features",
            "Flexible usage via photo or live camera",
            "Full control over colors and textures",
          ],
    },
    {
      key: "tiaras",
      title: isRTL ? "تجربة التيجان الافتراضية" : "Tiaras VTO",
      subtitle: isRTL
        ? "اعثر على التاج المثالي"
        : "Find Your Perfect Tiara Match",
      description: isRTL
        ? "غيّر تجربة تسوق التيجان باستخدام تقنية التجربة الافتراضية. دع المستخدمين يجربون تصاميم وتفاصيل مختلفة للتيجان للعثور على التاج المثالي بنتائج مذهلة وواقعية."
        : "Transform your tiara shopping with AI-powered Tiaras VTO technology. Let users experiment with different tiara styles, designs, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/tiaras.gif",
      link: "/tech/tiaras",
      howItWorks: isRTL
        ? [
            "ملاءمة واقعية عبر مختلف تسريحات الشعر",
            "أداء فوري بدون تأخير",
            "يعمل مع الكاميرا المباشرة أو الصور أو الفيديو",
          ]
        : [
            "Realistic fit across various hairstyles",
            "Instant, lag-free performance",
            "Works with live camera, photos, or videos",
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
        suiteName={dict.headAccessoriesSuite.suiteName}
        title={dict.headAccessoriesSuite.title}
        description={dict.headAccessoriesSuite.subtitle}
      />
      <SuiteCarousel
        slidesProp={slides}
        title={
          isRTL
            ? "اجعل اختيار الإكسسوارات أكثر تخصيصاً"
            : "Make accessory selection more personalized"
        }
        description={
          isRTL
            ? "شجع عملائك على تجربة إكسسوارات الرأس المتنوعة افتراضياً في الوقت الفعلي"
            : "Encourage your customers to virtually try on various head accessories, in real-time"
        }
      />
      <SuiteLines dict={dict.headAccessoriesSuite} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HeadAccessoriesSuitePageClient;
