"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LipSuitePageClientProps {
  dict: {
    makeupSuites: {
      lipSuite: {
        title: string;
        subtitle: string;
        suiteName: string;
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

const LipSuitePageClient = ({ dict, locale }: LipSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "shade",
      title: dict.makeupSuites.lipSuite.slides[0].title,
      subtitle: dict.makeupSuites.lipSuite.slides[0].subtitle,
      description: dict.makeupSuites.lipSuite.slides[0].description,
      image: "/images/lip-shade.gif",
      link: "/hub/makeup/lip-suite/lip-shade",
    },
    {
      key: "plump",
      title: dict.makeupSuites.lipSuite.slides[1].title,
      subtitle: dict.makeupSuites.lipSuite.slides[1].subtitle,
      description: dict.makeupSuites.lipSuite.slides[1].description,
      image: "/images/lip-plump.gif",
      link: "/hub/makeup/lip-suite/lip-plump",
    },
    {
      key: "contour",
      title: dict.makeupSuites.lipSuite.slides[2].title,
      subtitle: dict.makeupSuites.lipSuite.slides[2].subtitle,
      description: dict.makeupSuites.lipSuite.slides[2].description,
      image: "/images/lip-contour.gif",
      link: "/hub/makeup/lip-suite/lip-contour",
    },
  ];

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.makeupSuites.lipSuite.suiteName}
        title={dict.makeupSuites.lipSuite.title}
        description={dict.makeupSuites.lipSuite.subtitle}
        image="/images/lip-suite.gif"
        dict={dict}
        locale={locale}
      />
      <SuiteCarousel
        slidesProp={slides}
        title={dict.makeupSuites.lipSuite.carouselTitle}
        description={dict.makeupSuites.lipSuite.carouselDescription}
        dict={dict}
        locale={locale}
      />
      <SuiteLines dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} customBg="#040712" />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LipSuitePageClient;
