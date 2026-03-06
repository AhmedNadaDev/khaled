"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface FaceSuitePageClientProps {
  dict: {
    makeupSuites: {
      faceSuite: {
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

const FaceSuitePageClient = ({ dict, locale }: FaceSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "blusher",
      title: isRTL ? "تجربة البلاشر الافتراضية" : "Blusher VTO",
      subtitle: isRTL
        ? "أضف تورداً صحياً بطريقتك"
        : "Add a healthy flush your way",
      description: isRTL
        ? "اسمح للعملاء بمعاينة درجات البلاشر التي تعزز لون بشرتهم"
        : "Allow customers to preview blush tones that enhance their complexion",
      image: "/images/blusher.gif",
      link: "/hub/makeup/face-suite/blusher",
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي مكان الخدود ويطبق البلاشر بدمج ديناميكي",
            "جرب أنماطاً مختلفة، من الناعمة إلى الجريئة",
            "يمكن للمستخدمين مقارنة الدرجات",
          ]
        : [
            "AI detects cheek placement and applies blush with dynamic blending",
            "Try different styles, from soft to bold",
            "Users can compare shades",
          ],
    },
    {
      key: "concealer",
      title: isRTL ? "تجربة الكونسيلر الافتراضية" : "Concealer VTO",
      subtitle: isRTL ? "أخفِ العيوب فوراً" : "Erase imperfections instantly",
      description: isRTL
        ? "دع العملاء يجربون كونسيلر يطابق لون بشرتهم ويستهدف مناطق محددة"
        : "Let customers try on concealers that match their tone and target specific zones ",
      image: "/images/concealer.gif",
      link: "/hub/makeup/face-suite/concealer",
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي مناطق القلق الرئيسية (الهالات السوداء، الاحمرار، الشوائب)",
            "يطبق الكونسيلر الافتراضي بدقة ودمج طبيعي",
            "يمكن للمستخدمين مقارنة الدرجات",
          ]
        : [
            "AI identifies key concern zones (dark circles, redness, blemishes)",
            "Applies virtual concealer with precision and natural blending",
            "Users can compare shades",
          ],
    },
    {
      key: "foundation",
      title: isRTL ? "تجربة كريم الأساس الافتراضية" : "Foundation VTO",
      subtitle: isRTL
        ? "اعثر على الأساس المثالي في كل مرة"
        : "Find the perfect base every time",
      description: isRTL
        ? "قدم تطبيقاً افتراضياً دقيقاً يتكيف مع لون البشرة وملمسها."
        : "Introduce accurate virtual application that adapts to skin tone and texture.",
      image: "/images/foundation.gif",
      link: "/hub/makeup/face-suite/foundation",
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي خريطة بشرة الوجه ولونها لمحاكاة تطبيق كريم الأساس",
            "يمكن للمستخدمين معاينة لمسات نهائية مختلفة",
            "تعمل التجربة مباشرة عبر الكاميرا أو الصور/الفيديوهات المحملة",
          ]
        : [
            "AI maps facial skin and tone to simulate foundation application",
            "Users can preview different finishes",
            "Try-on works live via camera or uploaded images/videos",
          ],
    },
    {
      key: "contour",
      title: isRTL ? "تجربة الكونتور الافتراضية" : "Contour VTO",
      subtitle: isRTL ? "انحت وحدد كالمحترفين" : "Sculpt & define like a pro",
      description: isRTL
        ? "أبرز أفضل زوايا المستخدم مع الكونتور الافتراضي الذي يضيف عمقاً وبعداً بالضبط حيث يلزم"
        : "Bring out the user’s best angles with virtual contouring that adds depth and dimension exactly where it’s needed",
      image: "/images/contour.gif",
      link: "/hub/makeup/face-suite/contour",
      howItWorks: isRTL
        ? [
            "يحلل الذكاء الاصطناعي بنية الوجه ويطبق الكونتور على عظام الخد والفك والأنف",
            "درجات وأنماط دمج قابلة للتعديل",
            "مقارنة فورية للمظهر جنباً إلى جنب",
          ]
        : [
            "AI analyzes facial structure and applies contour along cheekbones, jawline, and nose",
            "Adjustable shades and blending styles",
            "Instant side-by-side look comparison",
          ],
    },
    {
      key: "highlighter",
      title: isRTL ? "تجربة الهايلايتر الافتراضية" : "Highlighter VTO",
      subtitle: isRTL ? "أضئ كل إطلالة" : "Light up every look",
      description: isRTL
        ? "اعرض كيف تعكس أنواع الهايلايتر المختلفة الضوء وتلمع على البشرة في الوقت الفعلي."
        : "Showcase how different highlighters reflect and shimmer on the skin in real time.",
      image: "/images/highlighter.gif",
      link: "/hub/makeup/face-suite/highlighter",
      howItWorks: isRTL
        ? [
            "يطبق الذكاء الاصطناعي الهايلايتر الافتراضي على نقاط الوجه البارزة: عظام الخد، عظمة الحاجب، الأنف، قوس كيوبيد",
            "يمكن للمستخدمين تجربة لمسات نهائية متعددة",
          ]
        : [
            "AI applies virtual highlighter on high points of the face: cheekbones, brow bone, nose, cupid’s bow",
            "Users can try multiple finishes",
          ],
    },
    {
      key: "bronzer",
      title: isRTL ? "تجربة البرونزر الافتراضية" : "Bronzer VTO",
      subtitle: isRTL
        ? "احصل على لمسة الشمس في أي وقت"
        : "Get that sun-kissed finish anytime",
      description: isRTL
        ? "اكتشف درجات البرونزر وأماكن وضعها لإضافة الدفء لبشرتهم"
        : "Explore bronzer shades and placements to warm up their complexion ",
      image: "/images/hub/2.gif",
      link: "/hub/makeup/face-suite/bronzer",
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي أفضل مناطق البرونزر لكل وجه",
            "معاينة الدفء الطبيعي، التوهج المنحوت، أو الإشراق البرونزي",
            "تجربة تفاعلية بالكامل قائمة على الكاميرا",
          ]
        : [
            "AI determines best bronzer zones for each user’s face",
            "Preview natural warmth, sculpted glow, or tanned radiance",
            "Fully interactive camera-based experience",
          ],
    },
  ];

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.makeupSuites.faceSuite.suiteName}
        title={dict.makeupSuites.faceSuite.title}
        description={dict.makeupSuites.faceSuite.subtitle}
        image="/images/hub/1.gif"
        dict={dict}
      />
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={dict.makeupSuites.faceSuite.carouselTitle}
        description={dict.makeupSuites.faceSuite.carouselDescription}
      />
      <SuiteLines dict={dict.makeupSuites.faceSuite} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default FaceSuitePageClient;
