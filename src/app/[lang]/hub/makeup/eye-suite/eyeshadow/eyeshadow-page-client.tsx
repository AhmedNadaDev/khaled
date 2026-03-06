"use client";

import EyeshadowOverviewSection from "@/components/sections/eyeshadow-overview-section";
import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesEyeshadow from "@/components/templates/tech-features-eyeshadow";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface EyeshadowPageClientProps {
  dict: {
    eyebrow: any; // Added to satisfy TS if needed based on previous context, though not used here directly
    eyeshadow: {
      techName: string;
      title: string;
      description: string;
      whatIsText: string;
      whyMattersText: string;
      features: {
        leftColumn: Array<{ title: string; description: string }>;
        rightColumn: Array<{ title: string; description: string }>;
      };
      hero?: {
        title?: string;
        description?: string;
      };
    };
    techHero?: {
      vto?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
    techCTA?: {
      vto?: string;
      title?: string;
      description?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
    techOverview?: {
      title?: string;
      whatIsTechnology?: string;
      whyDoesItMatter?: string;
    };
  };
  locale: string;
}

const EyeshadowPageClient = ({ dict, locale }: EyeshadowPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    eyeshadow: {
      leftColumnFeatures: dict.eyeshadow.features.leftColumn,
      rightColumnFeatures: dict.eyeshadow.features.rightColumn,
    },
  };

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
        suiteName={isRTL ? "ظلال العيون الافتراضية" : "Eyeshadow"}
        isSuite={false}
        tagText={isRTL ? "تجربة" : "VTO"}
        title={dict.eyeshadow?.hero?.title || dict.eyeshadow.title}
        description={
          dict.eyeshadow?.hero?.description || dict.eyeshadow.description
        }
        video="/videos/eye-shadow.mp4"
        image="/images/img-container.jpg" 
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة ظلال العيون الافتراضية"
            : "Overview Of Eyeshadow VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "أداة تجميل ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز تتيح للمستخدمين تجربة مجموعة واسعة من ظلال العيون، والقوامات، وأنماط التطبيق بشكل فوري باستخدام الكاميرا الحية أو الوسائط المحملة، دون الحاجة إلى وضع مكياج فعلي. تقوم الأداة بتتبع محيط الجفن بدقة لتوفير معاينة سلسة وفورية."
            : "An AI-powered beauty tool that allows users to instantly try on a wide range of eyeshadow shades, textures, and application styles using their live camera or uploaded photos without applying any real makeup. It accurately maps eyelid contours for a seamless, real-time preview.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "يمكن لظلال العيون تغيير المظهر بشكل كبير، ولكن غالباً ما يصعب تخيل كيف سيظهر اللون على ألوان البشرة وأشكال العيون المختلفة. تساعد هذه التجربة الافتراضية المستخدمين على استكشاف ومقارنة الأنماط في ثوانٍ، مما يعزز ثقتهم للشراء."
            : "Eyeshadow can dramatically change a look, but it's often hard to imagine how a color will appear on different skin tones and eye shapes. This virtual experience helps users explore and compare styles in seconds, boosting their confidence to purchase.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesEyeshadow
        dict={dict}
        leftColumnFeatures={techFeaturesData.eyeshadow.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.eyeshadow.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في الجمال الذين يتطلعون إلى عرض منتجات العيون افتراضياً بطريقة إبداعية وجذابة."
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase eye products virtually in a creative and engaging way."
        }
        techName={dict.eyeshadow.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyeshadowPageClient;
