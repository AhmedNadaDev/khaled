"use client";

import { Footer } from "@/components/templates/footer";
import LipContourOverviewSection from "@/components/sections/lip-contour-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LipContourPageClientProps {
  dict: {
    lipContour: {
      techName: string;
      title: string;
      description: string;
    };
    techHero?: {
      plansAndPrices: string;
      tryDemo: string;
    };
    techFeatures?: any;
    techBenefits?: any;
    techCTA?: any;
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

const LipContourPageClient = ({ dict, locale }: LipContourPageClientProps) => {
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
        suiteName={isRTL ? "الكونتور الافتراضية" : "Lip Contour"}
        isSuite={false}
        tagText={isRTL ? "تجربة" : "VTO"}
        title={
          dict.lipContour?.hero?.title ||
          (isRTL
            ? "دع عملائك يكتشفون مظهر الوجه المثالي في لحظات."
            : "Help Your Customers Find Their Perfect Lip Liner Instantly.")
        }
        description={
          dict.lipContour?.hero?.description ||
          (isRTL
            ? "ارتقِ بتجربة الجمال الرقمية الخاصة بك مع تجربة كونتور الشفاه المدعومة بالذكاء الاصطناعي في الوقت الفعلي. سواء من خلال الكاميرا المباشرة، أو تحميل صورة، أو فيديو، يمكن للمستخدمين تجربة مجموعة واسعة من أنماط وظلال محدد الشفاه بنتائج واقعية للغاية."
            : "Elevate your digital beauty experience with real-time AI-powered Lip Contour Try-On. Whether through live camera, uploaded image, or video, users can try on a wide range of lip liner styles and shades with ultra-realistic results")
        }
        // video="/videos/lipcontor-vto.mp4"
        image="/images/lip-shade.gif"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipContourOverviewSection dict={dict} locale={locale} />
      <TechFeatures image="/images/Fire2.png" dict={dict} locale={locale} />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في مجال الجمال الذين يتطلعون إلى عرض منتجات كونتور الشفاه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase lip contour products virtually in a creative and engaging way"
        }
        techName={dict.lipContour.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LipContourPageClient;
