"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface HandAccessoriesSuitePageClientProps {
  dict: {
    handAccessoriesSuite: {
      title: string;
      subtitle: string;
      suiteName: string;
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

const HandAccessoriesSuitePageClient = ({
  dict,
  locale,
}: HandAccessoriesSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "bangles",
      title: "Bangles VTO",
      subtitle: "Try On Bangles With Perfect Precision",
      description:
        "Transform your jewelry shopping with AI-powered Bangles VTO technology. Let users experiment with different bangle styles, sizes, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/Frame 1984077296.png",
      link: "/tech/bangles",
    },
    {
      key: "watches",
      title: "Watches VTO",
      subtitle: "Find Your Perfect Watch Match",
      description:
        "Transform your watch shopping with AI-powered Watches VTO technology. Let users experiment with different watch styles, sizes, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/Frame 1984077296-1.png",
      link: "/tech/watches",
    },
    {
      key: "bracelets",
      title: "Bracelets VTO",
      subtitle: "Find Your Perfect Bracelet Match",
      description:
        "Transform your bracelet shopping with AI-powered Bracelets VTO technology. Let users experiment with different bracelet styles, materials, and designs to find their perfect match with ultra-realistic results.",
      image: "/images/hub/Frame 1984077296-2.png",
      link: "/tech/bracelets",
    },
    {
      key: "rings",
      title: "Rings VTO",
      subtitle: "Find Your Perfect Ring Match",
      description:
        "Transform your ring shopping with AI-powered Rings VTO technology. Let users experiment with different ring styles, sizes, and materials to find their perfect match with ultra-realistic results.",
      image: "/images/hub/Frame 1984077296-3.png",
      link: "/tech/rings",
    },
  ];

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        dict={dict}
        locale={locale}
        suiteName={dict.handAccessoriesSuite.suiteName}
        title={dict.handAccessoriesSuite.title}
        description={dict.handAccessoriesSuite.subtitle}
      />
      <SuiteCarousel
        slidesProp={slides}
        title="Perfect Hand Accessories. Zero Guesswork."
        description="AI, AR, VR, VR & VTO tools to explore, try, and love every style, no testers needed."
      />
      <SuiteLines />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HandAccessoriesSuitePageClient;
