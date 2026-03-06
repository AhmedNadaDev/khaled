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
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";

interface SmartMirrorPageClientProps {
  dict: any;
  locale: string;
}

const SmartMirrorPageClient = ({
  dict,
  locale,
}: SmartMirrorPageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "face-glam",
      title: isRTL ? "المرآة الذكية لجمال الوجه" : "Smart Mirror Face Glam",
      subtitle: isRTL
        ? "مكياج الوجه المثالي، ببساطة"
        : "Flawless Face Makeup Simplified",
      description: isRTL
        ? "تجربة تتيح للعملاء اختبار منتجات مكياج الوجه فوراً عبر الأوامر الصوتية"
        : "Voice-activated navigation allows customers to test full-face looks instantly",
      // Note: You might need to update these video paths if you have specific videos for each suite
      video: "/videos/smart-mirror-hero.mp4",
      link: `/${locale}/smart-mirror/face-glam`,
      keyFeatures: isRTL
        ? [
            "أوامر صوتية لتبديل الدرجات والإطلالات بسهولة",
            "كشف ملامح الوجه والكونتور بالواقع المعزز",
            "مجموعة واسعة من منتجات الوجه في الوقت الفعلي",
          ]
        : [
            "Voice commands for seamless switching",
            "AI-powered skin mapping & contour detection",
            "Wide range of face products in real-time",
          ],
      howItWorks: isRTL
        ? [
            "يقوم الذكاء الاصطناعي بمسح بنية الوجه واكتشاف شكله العام",
            "يرسم الملامح الرئيسية (العيون، الشفاه، الخدود) بدقة",
            "يعمل عبر الكاميرا المباشرة أو الصور/الفيديوهات المحملة",
          ]
        : [
            "AI scans facial structure and detects overall face shape",
            "Maps key features (eyes, lips, cheeks) with precision",
            "Works via live camera or uploaded selfies/videos",
          ],
    },
    {
      key: "lips-glam",
      title: isRTL ? "المرآة الذكية لجمال الشفاه" : "Smart Mirror Lips Glam",
      subtitle: isRTL
        ? "اجعل الشفاه مثالية، فوراً"
        : "Perfect Your Pout Instantly",
      description: isRTL
        ? "دع المستخدمين يستكشفون منتجات الشفاه بدون استخدام اليدين مع تبديل الالوان واللمسات بالتحكم الصوتي"
        : "Let users explore lip products hands-free, With voice-controlled shade switching",
      video: "/videos/smart-mirror/lips-mirror.mp4",
      link: `/${locale}/smart-mirror/lips-glam`,
      keyFeatures: isRTL
        ? [
            "الكشف الفوري عن شكل الشفاه وتطبيق المستحضرات بدقة",
            "تبديل سلس عبر الأوامر الصوتية",
            "مكتبة واسعة من الدرجات",
            "مقارنة قبل وبعد لتسهيل اتخاذ القرار",
          ]
        : [
            "Real-time lip shape detection & mapping",
            "Voice command for seamless switching",
            "Wide library of shades and styles",
            "Before/after comparison for easy decision-making",
          ],
      howItWorks: isRTL
        ? [
            "يرسم الذكاء الاصطناعي شكل الشفاه ولون البشرة لتطبيق سلس",
            "تظهر الظلال في الوقت الفعلي عبر الكاميرا المباشرة",
            "يمكن للمستخدمين التبديل بين اللمسات النهائية (مات، لامع، إلخ)",
          ]
        : [
            "AI maps lip shape and skin tone for seamless application",
            "Shades appear in real time via live camera",
            "Users can toggle between finishes like matte, gloss, shimmer",
          ],
    },
    {
      key: "eyes-glam",
      title: isRTL ? "المرآة الذكية لجمال العيون" : "Smart Mirror Eyes Glam",
      subtitle: isRTL
        ? "استكشف إطلالات العيون، بسهولة"
        : "Transform Your Eye Look Effortlessly",
      description: isRTL
        ? "دع العملاء ييجربون منتجات مكياج العيون افتراضياً عبر أوامر صوتية"
        : "Let customers explore Eye Makeup combinations with voice commands",
      video: "/videos/smart-mirror-hero.mp4",
      link: `/${locale}/smart-mirror/eyes-glam`,
      keyFeatures: isRTL
        ? [
            "تبديل الإطلالات ولوحات الألوان عبر الصوت",
            "كشف شكل العين بدقة عبر الذكاء الاصطناعى",
            "مجموعة واسعة من منتجات العيون في الوقت الفعلي",
            "مقارنة قبل وبعد لتسهيل اتخاذ القرار"
          ]
        : [
            "Voice-controlled switching between palettes and styles",
            "AI-powered eye shape detection for precision",
            "Wide range of eye products in real-time",
            "Before/after comparison for easy decision-making",
          ],
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي شكل العين (لوزية، مبطنة، إلخ)",
            "يطبق ظلال العيون والكحل والماسكارا بدقة",
            "يعمل عبر الكاميرا المباشرة أو الصور المحملة",
          ]
        : [
            "AI detects eye shape (almond, hooded, etc.)",
            "Applies eyeshadow, eyeliner, and mascara with precision",
            "Works via live camera or uploaded selfies",
          ],
    },
    {
      key: "lenses-glam",
      title: isRTL ? "المرآة الذكية لجمال العدسات" : "Smart Mirror Lenses Glam",
      subtitle: isRTL
        ? "غير إطلالتك بسهولة بنظرة واحدة"
        : "Switch Your Look, One Glance at a Time",
      description: isRTL
        ? "جرب العدسات اللاصقة الملونة باستخدام الأوامر الصوتي مع نتائج فائقة الواقعية."
        : "Experiment with colored contact lenses using simple voice commands",
      video: "/videos/smart-mirror/lenses-mirror.mp4",
      link: `/${locale}/smart-mirror/lenses-glam`,
      keyFeatures: isRTL
        ? [
            "تبديل سلس عبر الأوامر الصوتية",
            "كشف القزحية والبؤبؤ لتطبيقات دقيقة وواقعية",
            "مكتبة واسعة من الدرجات الطبيعية والتجميلية",
            "مقارنة قبل وبعد لتسهيل اتخاذ القرار"
          ]
        : [
            "Voice command for seamless switching",
            "AI-powered iris & pupil detection for lifelike overlays",
            "Wide library of natural and cosmetic shades",
            "Before/after comparison for easy decision-making",
          ],
      howItWorks: isRTL
        ? [
            "تتبع العين المتقدم يضمن بقاء العدسات في مكانها",
            "تتكيف الطبقات مع الإضاءة لمظهر طبيعي",
            "تبديل فوري بين الألوان والأنماط",
          ]
        : [
            "Advanced eye tracking ensures lenses stay in place",
            "Overlays adapt to lighting for a natural look",
            "Instant switching between colors and patterns",
          ],
    },
    {
      key: "hair-glam",
      title: isRTL ? "المرآة الذكية لجمال الشعر" : "Smart Mirror Hair Glam",
      subtitle: isRTL
        ? "ألوان شعر لا نهائية، بدون مخاطرة"
        : "Endless Hair Colors, Zero Commitment",
      description: isRTL
        ? "دع العملاء يعاينون درجات الشعر الطبيعية والجريئة افتراضياً عبر الاوامر الصوتية"
        : "Let customers preview natural and bold hair shades hands-free",
      video: "/videos/smart-mirror-hero.mp4",
      link: `/${locale}/smart-mirror/hair-glam`,
      keyFeatures: isRTL
        ? [
            "التحكم الصوتي للتبديل السلس",
            "كشف خصلة الشعر وخريطة النسيج بدقة عبر الذكاء الاصطناعى",
            "مكتبة واسعة من ألوان الشعر الطبيعية والعصرية",
            "مقارنة قبل وبعد لتسهيل اتخاذ القرار"
          ]
        : [
            "Voice-activated for seamless switching",
            "AI-powered strand detection & texture mapping",
            "Wide library of natural and trendy hair colors",
            "Before/after comparison for easy decision-making"
          ],
      howItWorks: isRTL
        ? [
            "يفصل الذكاء الاصطناعي الشعر عن الخلفية والوجه",
            "يطبق اللون مع الحفاظ على الملمس واللمعان الطبيعي",
            "يعمل عبر الكاميرا المباشرة في الوقت الفعلي",
          ]
        : [
            "AI separates hair from background and face",
            "Applies color while preserving natural texture and shine",
            "Works via live camera in real-time",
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

      {/* Hero Section [Source: image_b61070.png] */}
      <HubHero
        hubImgPath="/images/demo/checker.png"
        hubName={isRTL ? "المرآة الذكية" : "Smart Mirror Glam"}
     
        title={
          isRTL
            ? "بوابتك المستقبلية لتجربة تجميل تفاعلية بدون لمس الشاشة."
            : "A Futuristic Gateway To A Hands-Free, Immersive Beauty Experience"
        }
        subtitle={
          isRTL
            ? "تحوّل المرآة الذكية لتجربة شاملة طريقة اكتشاف وتجربة وشراء مستحضرات التجميل باستخدام أوامر صوتية متقدمة وتجربة افتراضية فورية، دون الحاجة إلى لمس الشاشة."
            : "Smart Mirror Glam transforms how users explore, try, and shop beauty products through advanced voice commands and real-time virtual try-ons, all without ever touching a screen"
        }
        dict={dict}
        locale={locale}
      />

      {/* What Is Section [Source: image_b61037.png] */}
      <HubWhatIsMakeup
        imageSrc="/images/gate/smart-mirror/hub.png"
        dict={{
          ...dict,
          makeupHub: {
            whatIsMakeup: {
              title: isRTL
                ? "ما هي المرآة الذكية؟"
                : "What Is Smart Mirror Glam?",
              description: isRTL
                ? "هي مركز تجميل متطور معزز بتقنية الواقع المعزز، مصمم لتقديم تجربة تسوق سهلة وتفاعلية. يمكن للمستخدمين تجربة مستحضرات التجميل فورًا بمجرد إصدار الأوامر الصوتية. تساعد هذه التقنية العلامات التجارية، المتاجر، والمؤثرين على خلق تجارب تفاعلية وشخصية ومبتكرة تعزز الثقة، التفاعل، وتزيد معدلات الشراء."
                : "Smart Mirror Glam is a next-generation beauty hub powered by AR, designed to deliver an effortless and intuitive shopping experience. Users can try-on makeup products instantly, simply by speaking. This hub helps brands, retailers, and influencers create engaging, personalized, and futuristic experiences that boost confidence, deepen interaction, and increase conversions",
            },
          },
        }}
        locale={locale}
      />

      {/* Product Suites Section [Source: images b61093, b61076, b610ac, b610b1, b610ca] */}
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "المرآة الذكية لجمال الشفاه"
            : "Discover The Complete Smart Mirror Glam"
        }
        description={
          isRTL
            ? "دع المستخدمين يستكشفون منتجات الشفاه بدون استخدام اليدين مع تبديل الالوان واللمسات بالتحكم الصوتي"
            : "Allow customers to try-on makeup products instantly, simply by speaking"
        }
      />

      {/* Key Features Section [Source: image_b610ce.png] */}
      <MakeupKeyFeatures
        title={
          isRTL
            ? "لماذا تختار المرآة الذكية لتجربة شاملة لعلامتك التجارية؟"
            : "Why Smart Mirror Glam Works For Your Brand?"
        }
        items={[
          {
            title: isRTL ? "تجربة تفاعلية وغامرة" : "Immersive & Interactive",
            description: isRTL
              ? "تجذب اهتمام العملاء من خلال معاينات حية وتفاعلية تشجعهم على استكشاف المنتجات بشكل أعمق ولمدة أطول."
              : "Captures customer attention with engaging, real-time previews that encourage longer exploration and deeper product discovery",
          },
          {
            title: isRTL ? "زيادة التحويلات" : "Boosts Conversions",
            description: isRTL
              ? "تعرض معاينات واقعية ودقيقة للمنتجات تقلل التردد، تبني الثقة، وتشجع على اتخاذ قرارات شراء واثقة."
              : "Delivers realistic, true-to-life product previews that reduce hesitation, build trust, and drive more confident purchase decisions",
          },
          {
            title: isRTL ? "آمنة وبدون لمس" : "Hygienic & Contact-Free",
            description: isRTL
              ? "توفر رحلة تسوق صحية وآمنة دون الحاجة إلى العينات المادية أو التفاعل مع الشاشات، مما يجعلها حديثة وصديقة للصحة."
              : "Provides a safe, touchless shopping journey by removing the need for physical testers or screen interaction, making it both modern and health-conscious",
          },
          {
            title: isRTL ? "سهولة الوصول" : "Frictionless Access",
            description: isRTL
              ? "تعمل بسلاسة عبر الأوامر الصوتية وتقنية التجربة الافتراضية (AR) على المرايا الذكية، ومتاجر البيع بالتجزئة، لتضمن تجربة موحدة وسلسة."
              : "Works effortlessly with voice commands and AR try-on technology across smart mirrors, kiosks, and retail environments for a smooth, consistent experience",
          },
        ]}
        mainImages={{
          left: {
            width: "282px",
            height: "367px",
            src: "/images/gate/smart-mirror/smart-mirror-left.png",
            left: "-75px",
            bottom: "-100px",
          },
          right: {
            width: "270px",
            height: "367px",
            src: "/images/gate/smart-mirror/smart-mirror-right.png",
            bottom: "-50px",
            right: "-25px",
          },
          center: {
            width: "476px",
            height: "594px",
            src: "/images/gate/smart-mirror/smart-mirror-center.png",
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

      {/* Build For Section [Source: image_b610d2.jpg] */}
      <HubBuildForMakeup
        dict={dict}
        locale={locale}
        title={
          isRTL
            ? "لمن صممت هذه التقنية؟"
            : "Built For Digital Beauty Leaders"
        }
        subtitle={
          isRTL
            ? "صممت لإعادة تعريف تجربة التسوق عبر مختلف القطاعات"
            : "Smart Mirror Glam is designed to redefine shopping journeys across industries."
        }
        imageSrc="/images/gate/smart-mirror/built-for.png"
        cards={[
          {
            title: isRTL
              ? "المتاجر وصالات العرض"
              : "Cosmetic Retailers",
            description: isRTL
              ? "ارتقِ بتجربة التسوق داخل المتجر عبر الشاشات التي تستجيب للأوامر الصوتية وتعرض معاينات فورية للمكياج."
              : "Elevate the in-store experience on devices that respond to voice and deliver instant previews",
          },
          {
            title: isRTL
              ? "علامات التجميل ومستحضرات التجميل"
              : "Beauty & Cosmetic Brands",
            description: isRTL
              ? "امنح العملاء القدرة على تجربة إطلالات مكياج كاملة دون لمس أي شيء، مما يعزز الثقة ويزيد المبيعات."
              : "Let shoppers experiment with full makeup looks hands-free, building trust and boosting sales",
          },
          {
            title: isRTL ? "منصات التجارة الإلكترونية" : "E-commerce Platforms",
            description: isRTL
              ? "قدّم تجربة تجربة افتراضية مستقبلية وتسوق شخصي مدمج مباشرة مع كتالوج منتجاتك."
              : "Deliver futuristic try-on and personalized shopping journeys, directly integrated with your catalog",
          },
          {
            title: isRTL ? "التسويق والمؤثرون" : "Marketing & Influencers",
            description: isRTL
              ? "ابتكر حملات ومحتوى تفاعلي يبهر الجمهور باستخدام تقنيات التجميل بدون لمس، ليصبح التسوق تجربة ممتعة وفريدة."
              : "Create interactive campaigns and content that wow audiences with touchless beauty tech",
          },
        ]}
      />

      {/* Statistics Section [Updated with image_b617b2.jpg] */}
      <HubStatistic
        data={{
          title: isRTL ? "الإحصائيات الرئيسية" : "Key Statistics",
          statistics: [
            {
              percentage: "70%",
              title: isRTL
                ? "من العملاء يفضلون التجربة"
                : "consumers prefer Trying",
              description: isRTL
                ? "بدون لمس في متاجر البيع بالتجزئة."
                : "Hands-free, touchless solutions in retail environments",
            },
            {
              percentage: "49%",
              title: isRTL
                ? "من متسوقي مستحضرات التجميل"
                : "increase in engagement time",
              description: isRTL
                ? "يشعرون بثقة أكبر عند تجربة المنتجات افتراضياً"
                : "Reported by brands adopting AR + voice navigation",
            },
            {
              percentage: "2.8X",
              title: isRTL
                ? "ضعف في وقت التفاعل"
                : "beauty shoppers say VTO",
              description: isRTL
                ? "تم الإبلاغ عنها من قبل العلامات التجارية التي تتبنى الواقع المعزز + الملاحة الصوتية"
                : "Increases confidence in their purchase decisions",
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

export default SmartMirrorPageClient;
