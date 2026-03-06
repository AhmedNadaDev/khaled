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
      title: isRTL ? "تجربة الأقراط الافتراضية" : "Earrings Try-On",
      subtitle: isRTL
        ? "لمسة أنيقة على كل إطلالة"
        : "A subtle detail with a major impact",
      description: isRTL
        ? "تسمح هذه التقنية للمستخدم بتجربة أنواع متعددة من الأقراط بشكل دقيق ومتناسق مع شكل الأذن، سواء كانت طويلة، دائرية، صغيرة، أو مرصعة."
        : "Lets users virtually try on a variety of earrings - from studs to hoops and drops - with accurate positioning on the ear",
      video: "/videos/head-earrings.mp4",
      link: "/hub/accessories/face-accessories-suite/earrings-try-on",
      keyFeatures: isRTL
        ? [
            "تجربة واقعية تتفاعل مع حركة الوجه",
            "دعم لتنوع كبير من التصاميم",
            "تعمل من خلال الكاميرا أو الصور والفيديوهات",
          ]
        : [
            "Realistic interaction with face movement",
            "Wide variety of designs supported",
            "Works with camera, photo, or video",
          ],
      howItWorks: isRTL
        ? [
            "يقوم الذكاء الاصطناعي بتحديد موضع الأذن ومحاذاتها",
            "يتم عرض الأقراط بتقنية 3D واقعية",
            "يمكن تغيير الشكل والخامة بسهولة",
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
      subtitle: isRTL ? "رؤية أوضح، مظهر أفضل" : "See clearly, look better",
      description: isRTL
        ? "تمكن هذه التقنية العملاء من تجربة النظارات بأشكال متعددة وبواقعية عالية، مما يساعده على اختيار الإطار المثالي الذي يناسب شكل وجهه وذوقه."
        : "With high realism, this feature enables users to virtually try on multiple prescription eyewear style",
      video: "/videos/head-glasses.mp4",
      link: "/hub/accessories/face-accessories-suite/glasses",
      keyFeatures: isRTL
        ? [
            "تجربة تفاعلية وسلسة بدون تحميل تطبيق",
            "دعم للتبديل الفوري بين التصاميم",
            "مناسبة لمختلف احتياجات وأذواق العملاء",
          ]
        : [
            "Interactive, app-free experience",
            "Instant preview of multiple frame styles",
            "Ideal for diverse customer needs and preferences",
          ],
      howItWorks: isRTL
        ? [
            "يتم تحليل أبعاد الوجه وتطبيق الإطار بدقة",
            "تعرض التقنية النظارات بتفاصيلها الواقعية",
            "يمكن تبديل الأشكال فوراً ومقارنتها",
          ]
        : [
            "Facial dimensions are analyzed for precise alignment",
            "Glasses appear with high-fidelity rendering",
            "Seamless switching between different models and comparisons",
          ],
    },
    {
      key: "sun-glasses",
      title: isRTL ? "تجربة النظارات الشمسية الافتراضية" : "Sunglasses VTO",
      subtitle: isRTL
        ? "الأناقة تبدأ من النظرة الأولى"
        : "Style starts at first glance",
      description: isRTL
        ? "تمنح هذه التقنية العملاء إمكانية تجربة تصاميم متعددة من النظارات الشمسية فى الوقت الفعلي، مع تفاعل دقيق مع شكل الوجه ولون البشرة."
        : "Allows users to try on a wide variety of sunglasses designs in real time, accurately matching facial structure and skin tone",
      video: "/videos/head-sunglasses.mp4",
      link: "/hub/accessories/face-accessories-suite/sunglasses",
      keyFeatures: isRTL
        ? [
            "محاكاة واقعية لتصميم وإطار النظارة",
            "دعم لجميع أشكال الوجوه وتدرجات البشرة",
            "تجربة فورية عبر الكاميرا أو الوسائط المرفوعة",
          ]
        : [
            "Realistic rendering of shape and frame",
            "Compatible with all face shapes and skin tones",
            "Instant experience via live camera or uploaded image",
          ],
      howItWorks: isRTL
        ? [
            "يتعرف الذكاء الاصطناعي على ملامح الوجه بدقة",
            "يتم عرض النظارات الشمسية بشكل ثلاثي الأبعاد على الوجه",
            "يمكن التبديل بين الأشكال والألوان بسهولة",
            "تعمل عبر الكاميرا المباشرة أو الصور/الفيديوهات المحملة",
          ]
        : [
            "AI detects facial features with precision",
            "Sunglasses appear in 3D directly on the user's face",
            "Users can easily switch between different styles",
            "Works via live camera or uploaded selfies/videos",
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
        video="/videos/face-accessories-vto.mp4"
        dict={dict}
        locale={locale}
        suiteName={dict.faceAccessoriesSuite.suiteName}
        title={dict.faceAccessoriesSuite.title}
        description={dict.faceAccessoriesSuite.subtitle}
        objectFit="contain"
      />
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "إكسسوارات افتراضية، تأثير حقيقي."
            : "Virtual Accessories, Real Impact."
        }
        description={
          isRTL
            ? "دع عملائك يعاينون النظارات الشمسية، والنظارات الطبية، والأقراط في تجربة رقمية واحدة سلسة"
            : "Let your customers preview sunglasses, eye wear, and earrings in one seamless digital experience"
        }
      />
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "لماذا يعتبر جناح إكسسوارات الوجه مثالي لعلامتك التجارية؟"
            : "Face Accessories Suite Empowers Modern Brands"
        }
        items={[
          {
            title: isRTL ? "واقعية بصرية" : "Visual Realism",
            description: isRTL
              ? "تمنح المتسوقين معاينات واقعية للإكسسوارات."
              : "Gives shoppers lifelike previews for accessories.",
            color: "#A44C58",
          },
          {
            title: isRTL ? "تعزيز المبيعات" : "Boosts Sales",
            description: isRTL
              ? "عن طريق زيادة التحويلات والتفاعل."
              : "By increasing conversions and engagement.",
            color: "#D67C4E",
          },
          {
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "تساعد المشترين على اختيار الإكسسوارات التي تناسبهم حقاً"
              : "Helps buyers choose accessories that truly fit them",
            color: "#F3B556",
          },
          {
            title: isRTL ? "يحفز المحتوى" : "Drives UGC",
            description: isRTL
              ? "تشجع على إنشاء محتوى قابل للمشاركة وجاهز للمؤثرين."
              : "Encourages shareable, influencer-ready content.",
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "رؤى ذكية" : "Smart Insights",
            description: isRTL
              ? "توفر بيانات لتحسين المنتجات والتسويق."
              : "Provides data to refine products and marketing.",
            color: "#7CF79D",
          },
          {
            title: isRTL ? "سهولة التكامل" : "Easy Integration",
            description: isRTL
              ? "تعمل بسلاسة على الجوال، سطح المكتب، والتقنيات داخل المتجر."
              : "Work seamlessly on mobile, desktop, and in-store tech.",
            color: "#62B5D1",
          },
        ]}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default FaceAccessoriesSuitePageClient;
