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

interface HairDyePageClientProps {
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

const HairDyePageClient = ({ dict, locale }: HairDyePageClientProps) => {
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
        suiteName={isRTL ? "تجربة صبغة الشعر الافتراضية" : "Hair Dye VTO"}
        title={
          isRTL
            ? "أعد تصور كيفية استكشاف العملاء للون الشعر"
            : "Reimagine how customers explore hair color"
        }
        description={
          isRTL
            ? "قدم تجربة تفاعلية ذكية تتيح للمستخدمين تجربة درجات صبغة شعر طبيعية أو جريئة فوراً"
            : "Deliver a smart, interactive experience that lets users try natural or bold hair dye shades, instantly"
        }
        image="/images/hub/hair.gif"
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        whatItIs={{
          content: isRTL
            ? "تستخدم تقنية تجربة صبغة الشعر الافتراضية الذكاء الاصطناعي لاكتشاف أقسام الشعر بدقة وتطبيق محاكاة ألوان ثلاثية الأبعاد واقعية عبر الكاميرا المباشرة أو الصور المحملة أو الفيديو"
            : "Hair Dye VTO uses AI to detect hair sections with precision and applies realistic 3D color simulations through live camera, uploaded photo, or video",
        }}
        whyItMatters={{
          content: isRTL
            ? "اختيار لون الشعر عملية بصرية للغاية وغالباً ما تكون عاطفية. تقضي هذه التجربة على عدم اليقين، مما يساعد المستخدمين على رؤية النتيجة قبل الالتزام، مما يعزز الثقة والاطمئنان."
            : "Choosing hair color is highly visual, and often emotional. This try-on eliminates uncertainty, helping users see the result before they commit, boosting trust and confidence.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures image="/images/Fire2.png" dict={dict} locale={locale} />

      <AnimatedLines />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        techName={isRTL ? "صبغة الشعر" : "Hair Dye"}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HairDyePageClient;
