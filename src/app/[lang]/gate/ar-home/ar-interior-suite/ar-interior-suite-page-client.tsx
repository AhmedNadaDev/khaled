"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SpaceVisualizationCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/space-visualization-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SpaceVisualizationSuiteLines from "@/components/templates/space-visualization-suite-lines";
import SpaceVisualizationTechLaunchSection from "@/components/templates/space-visualization-tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface SpaceVisualizationPageClientProps {
  dict: {
    gates: {
      spaceVisualization: {
        title: string;
        subtitle: string;
        suiteName: string;
        heroTitle: string;
        carouselTitle: string;
        carouselDescription: string;
        slides: Array<{
          key: string;
          title: string;
          subtitle?: string;
          description: string;
        }>;
      };
    };
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      launchGates: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchHubs: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchTechnologies: {
        title: string;
        description: string;
        buttonText: string;
      };
      supportedPlatforms: string;
      bestOffer: string;
    };
  };
  locale: string;
}

const SpaceVisualizationPageClient = ({
  dict,
  locale,
}: SpaceVisualizationPageClientProps) => {
  const isRTL = locale === "ar";

const slides: SuiteCarouselSlide[] = [
  {
    key: "ar-furniture",
    title: isRTL ? "أثاث الواقع المعزز" : "AR Furniture",
    subtitle: isRTL
      ? "صمم غرفتك بنقرة واحدة."
      : "Design your room, in one tap.",
    description: isRTL
      ? "يضع العملاء قطع أثاث مختلفة مباشرة في منازلهم ويتسوقون على الفور."
      : "Customers place different furniture items directly in their homes and shop instantly.",
    video: "/videos/furniture.mp4",
    link: "/gate/ar-home/ar-furniture",
    keyFeatures: isRTL
      ? [
          "عرض كامل للمنتج بالواقع المعزز.",
          "وضع وتدوير وتغيير حجم الأثاث في الوقت الفعلي.",
          "النقر للإضافة إلى السلة للتسوق الفوري.",
          "يعمل عبر الويب أو التطبيق أو الأجهزة الذكية.",
        ]
      : [
          "Full room visualization in AR.",
          "Real-time placement, rotation, and scaling of furniture.",
          "Tap-to-cart for instant shopping.",
          "Works across web, app, or smart devices.",
        ],
    howItWorks: isRTL
      ? [
          "يتم عرض كل قطعة في معاينة تفاعلية بالواقع المعزز",
          "كل قطعة أثاث مرتبطة بمخزونك المباشر",
          "يمكن للمستخدمين وضع القطع وتدويرها وعرضها في مساحتهم الفعلية",
          "إضافة قطع فردية أو شراء مجموعات كاملة بنقرة واحدة",
        ]
      : [
          "Each item is displayed in an interactive AR preview",
          "Every furniture item is linked to your live inventory",
          "Users can place, rotate, and view pieces in their actual space",
          "Add individual items or purchase full sets with one click",
        ],
  },
  {
    key: "ar-decor",
    title: isRTL ? "ديكور الواقع المعزز" : "AR Decor",
    subtitle: isRTL
      ? "نسق مساحتك على الفور."
      : "Style your space, instantly.",
    description: isRTL
      ? "يمكن للعملاء تصور قطع الديكور مباشرة في غرفهم والتسوق على الفور، قطعة بقطعة."
      : "Customers can visualize décor items directly in their rooms and shop instantly, piece by piece.",
    video: "/videos/decfor.mp4",
    link: "/gate/ar-home/ar-decor",
    keyFeatures: isRTL
      ? [
          "تصور كامل للمنتج بالواقع المعزز.",
          "وضع وتعديل قطع الديكور في الوقت الفعلي.",
          "النقر للإضافة إلى السلة للتسوق الفوري.",
          "يعمل عبر الويب أو التطبيق أو الأجهزة الذكية.",
        ]
      : [
          "Complete product visualization in AR.",
          "Real-time placement and adjustment of décor items.",
          "Tap-to-cart for instant shopping.",
          "Works across web, app, or smart devices.",
        ],
    howItWorks: isRTL
      ? [
          "يتم عرض كل قطعة ديكور في معاينة تفاعلية بالواقع المعزز",
          "كل قطعة مرتبطة بمخزونك المباشر",
          "يمكن للمستخدمين وضع المنتجات وتدويرها وعرضها في مساحتهم الخاصة",
          "إضافة قطع فردية أو شراء المجموعة الكاملة بنقرة واحدة",
        ]
      : [
          "Each décor item is displayed in an interactive AR preview",
          "Every item is linked to your live inventory",
          "Users can place, rotate, and view products in their own space",
          "Add individual pieces or purchase the full set in one tap",
        ],
  },
  {
    key: "ar-wall-accents",
    title: isRTL ? "لمسات الحائط بالواقع المعزز" : "AR Wall Accents",
    subtitle: isRTL
      ? "بث الحياة في الجدران بنقرة واحدة."
      : "Bring walls to life, in one tap.",
    description: isRTL
      ? "يستعرض العملاء فن ديكور الحائط واللمسات مباشرة على جدرانهم باستخدام الواقع المعزز."
      : "Customers preview wall décor art and accents directly on their walls using AR.",
    video: "/videos/wall.mp4",
    link: "/gate/ar-home/ar-wall-accent",
    keyFeatures: isRTL
      ? [
          "تصور كامل للحائط بالواقع المعزز.",
          "الوضع والتدوير وتغيير الحجم في الوقت الفعلي.",
          "النقر للإضافة إلى السلة للتسوق الفوري.",
          "يعمل عبر الويب أو التطبيق أو الأجهزة الذكية.",
        ]
      : [
          "Full wall visualization in AR.",
          "Real-time placement, rotation, and scaling.",
          "Tap-to-cart for instant shopping.",
          "Works across web, app, or smart devices.",
        ],
    howItWorks: isRTL
      ? [
          "يتم عرض كل قطعة ديكور في معاينة تفاعلية بالواقع المعزز.",
          "كل منتج مرتبط بمخزونك المباشر.",
          "يمكن للمستخدمين وضع العناصر وتدويرها وتغيير حجمها في بيئتهم الحقيقية.",
          "إضافة قطع فردية أو شراء مجموعات كاملة بنقرة واحدة",
        ]
      : [
          "Each décor item is displayed in an interactive AR preview.",
          "Every product is linked to your live inventory.",
          "Users can place, rotate, and scale items in their real environment.",
          "Add individual pieces or purchase entire sets with a single tap",
        ],
  },
];

  return (
    <div className={`text-nova-text-light min-h-screen bg-[#0d0306]`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        useBackgroundImage
        isArGate
        locale={isRTL ? "ar" : "en"}
        suiteName={isRTL ? "التصميم الداخلي" : "AR Interior"}
        title={
          isRTL
            ? "غيّر طريقة تسوق العملاء للديكور وقطع الأثاث."
            : "Transform How Customers Shop Decor and Furniture Items."
        }
        description={
          isRTL
            ? "جناح مدعوم بالذكاء الاصطناعي يتيح للمستخدمين معاينة وتخصيص وتجربة وضع الأثاث والديكور وزخارف الجدران افتراضيًا في مساحاتهم الخاصة، مباشرةً من هواتفهم."
            : "AI-powered suite that allows users to visualize, customize, and virtually place furniture, décor, and wall accents in their own spaces, all from their phone or device."
        }
        image="/images/gate/ar-home/interior-suite.png"
        dict={defaultTechLaunchDict}
      />

      <SpaceVisualizationCarousel
        slidesProp={slides}
        title={dict.gates.spaceVisualization.carouselTitle}
        description={dict.gates.spaceVisualization.carouselDescription}
        dict={dict}
        locale={locale}
      />
      <SpaceVisualizationSuiteLines
        title={
          isRTL
            ? "لماذا تختار باقة التصميم الداخلي بالواقع المعزز لمنصتك؟"
            : "Why Choose AR Interior Suite For Your Platform?"
        }
        imageSrc="/images/gate/ar-home/why-choose-interior.png"
        features={[
          {
            position: "left",
            id: 1,
            title: isRTL ? "تصور واقعي" : "Realistic Visualization",
            description: isRTL
              ? "شاهد قطع الأثاث والديكور في مساحات حقيقية بدقة عالية."
              : "See furniture and décor items in real spaces with accuracy.",
            color: "#A44C58",
          },
          {
            position: "right",
            id: 2,
            title: isRTL ? "شراء بثقة" : "Confident Buying",
            description: isRTL
              ? "ساعد العملاء على تصور المنتجات بدقة لاتخاذ قرارات مدروسة."
              : "Helps customers visualize items accurately for informed decisions.",
            color: "#05C76C",
          },
          {
            position: "left",
            id: 3,
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "قلل الأخطاء من خلال المعاينة الواقعية للمنتج قبل الشراء."
              : "Minimizes mistakes with realistic previews before purchase.",
            color: "#FFF200",
          },
          {
            position: "right",
            id: 4,
            title: isRTL ? "سهولة الدمج" : "Easy Integration",
            description: isRTL
              ? "جاهز عبر حزمة تطوير البرمجيات (SDK) ومتوافق مع جميع المنصات الرئيسية."
              : "SDK-ready and compatible with all major platforms.",
            color: "#F79109",
          },
          {
            position: "left",
            id: 5,
            title: isRTL ? "رؤى قابلة للتنفيذ" : "Actionable Insights",
            description: isRTL
              ? "احصل على بيانات قيمة من تفاعلات المستخدمين لتحسين المبيعات."
              : "Gain valuable data from user interactions to optimize sales.",
            color: "#62B5D1",
          },
        ]}
        locale={locale}
      />
      <TechLaunchSection
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق بوابة الفضاء AR؟"
            : "Are You Ready To Launch AR Space Gate?"
        }
        dict={dict}
        locale={locale}
        accentColor="#C2406B"
        customBg="#0d0306"
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default SpaceVisualizationPageClient;
