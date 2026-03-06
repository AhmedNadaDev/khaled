"use client";

import AnimatedLines from "@/components/AnimatedLines";
import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface EyeColorPageClientProps {
  dict: {
    lipShade: {
      techName: string;
      title: string;
      description: string;
      hero?: {
        suiteName: string;
        title: string;
        description: string;
      };
    };
    techHero?: {
      plansAndPrices: string;
      tryDemo: string;
    };
    techFeatures: {
      title: string;
      defaultLeftFeatures: { title: string; description: string }[];
      defaultRightFeatures: { title: string; description: string }[];
    };
    techBenefits?: any;
    techCTA: {
      vto: string;
      title: string;
      description: string;
      plansAndPrices: string;
      tryDemo: string;
    };
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      contactUsButton: string;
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
    suiteReadyToLaunch?: {
      title: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      getWebSDK: string;
      getMobileSDK: string;
    };
  };
  locale: string;
}

const EyeColorPageClient = ({ dict, locale }: EyeColorPageClientProps) => {
  const isRTL = locale === "ar";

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
        suiteName={isRTL ? "تجربة لون العيون الافتراضية" : "Eye Color VTO"}
        title={
          isRTL
            ? "اعثر على العدسات المثالية بكل ثقة"
            : "Find the perfect Lenses with confidence"
        }
        description={
          isRTL
            ? "قدم طريقة غامرة للعملاء لتجربة العدسات اللاصقة التجميلية أو الطبية، مدعومة بالواقع المعزز والذكاء الاصطناعي"
            : "Offer an immersive way for customers to try cosmetic or medical contact lenses, powered by AR and AI"
        }
        image="/images/lenses-hub.gif"
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        whatItIs={{
          content: isRTL
            ? "أداة ذكية مدعومة بالواقع المعزز والذكاء الاصطناعي تتيح للمستخدمين تجربة ألوان وأنماط عدسات مختلفة مباشرة على قزحية العين، مما يوفر تراكباً واقعياً يتحرك مع اتجاه العين."
            : "An intelligent AR- and AI-powered tool that lets users try different lens colors and styles directly on their irises, offering a realistic overlay that moves with eye direction.",
        }}
        whyItMatters={{
          content: isRTL
            ? "تؤثر العدسات بشكل كبير على المظهر العام للعيون والوجه. تساعد هذه التجربة الافتراضية المستخدمين في العثور على ما يناسبهم تماماً بثقة، مما يقلل من التردد ويسرع قرارات الشراء."
            : "Lenses significantly affect the overall look of the eyes and face. This virtual try-on helps users find their perfect fit with confidence, reducing hesitation and speeding up purchasing decisions.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures image="/images/Fire2.png" dict={dict} locale={locale} />

      <AnimatedLines />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        techName={isRTL ? "لون العيون" : "Eye Color"}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyeColorPageClient;
