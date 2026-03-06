"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SpaceVisualizationCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/space-visualization-carousel";
import GlobalSuiteHero from "@/components/templates/global-suite-hero-visualization";
import SpaceVisualizationSuiteLines from "@/components/templates/space-visualization-suite-lines";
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
      key: "virtual-tours",
      title: isRTL ? "جولات افتراضية ٣٦٠ درجة" : "360° Virtual Tours",
      subtitle: isRTL
        ? "ادخل إلى المنازل والغرف والمساحات."
        : "Step inside homes, rooms, and spaces.",
      description: isRTL
        ? "حول الطريقة التي يختبر بها الناس التصميمات الداخلية من خلال جولات افتراضية غامرة بالكامل."
        : "Transform the way people experience interiors with fully immersive virtual tours.",
      image: "/images/gate/visualization/3d-modeling.png",
      link: "/gate/ar-home/360-virtual-tours",
      keyFeatures: isRTL
        ? [
            "استكشاف غرف غامرة (غرف نوم، مطابخ، إلخ).",
            "جولات كاملة للعقارات (شقق، فيلات، مكاتب).",
            "عناصر تفاعلية.",
            "بيئات واقعية مع إضاءة متكيفة.",
          ]
        : [
            "Immersive room exploration (bedrooms, kitchens, etc.)",
            "Full property tours (apartments, villas, or offices)",
            "Interactive elements",
            "Realistic Environments with adaptive lighting",
          ],
      howItWorks: isRTL
        ? [
            "يتنقل المستخدمون عبر بيئات ٣٦٠ درجة واقعية.",
            "يمكن تدوير الأشياء وتعديلها ومعاينتها.",
            "تتكيف الجولات مع الإضاءة والبيئة لانغماس حقيقي.",
            "يعمل بسلاسة على أجهزة الكمبيوتر والموبايل والواقع الافتراضي.",
          ]
        : [
            "Users navigate through realistic 360° environments.",
            "Objects, layouts, and décor can be rotated, adjusted, and previewed.",
            "Tours adapt to lighting and environment for true-to-life immersion.",
            "Works seamlessly on desktop, mobile, or VR.",
          ],
    },
  ];

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      <GlobalSuiteHero
        suiteName={
          <>
            <span className="gradient-text font-montserrat text-sm font-medium sm:text-base md:text-lg">
              Space Visualization
            </span>
            <span className="font-montserrat px-1 text-sm font-medium text-white sm:text-base md:text-lg">
              Suite
            </span>
          </>
        }
        title={dict.gates.spaceVisualization.heroTitle}
        description={dict.gates.spaceVisualization.subtitle}
        backgroundImage="/images/hero/space-visual.png"
        dict={dict}
        locale={locale}
      />

      <SpaceVisualizationCarousel
        slidesProp={slides}
        title={dict.gates.spaceVisualization.carouselTitle}
        description={dict.gates.spaceVisualization.carouselDescription}
        dict={dict}
        locale={locale}
      />
      <SpaceVisualizationSuiteLines dict={dict} locale={locale} />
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
