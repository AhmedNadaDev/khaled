"use client";

import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesLashes from "@/components/templates/tech-features-lashes";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LashesPageClientProps {
  dict: {
    lashes: {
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

const LashesPageClient = ({ dict, locale }: LashesPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    lashes: {
      leftColumnFeatures: dict.lashes.features.leftColumn,
      rightColumnFeatures: dict.lashes.features.rightColumn,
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
        suiteName={isRTL ? "الرموش" : "Lashes"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={dict.lashes?.hero?.title || dict.lashes.title}
        description={dict.lashes?.hero?.description || dict.lashes.description}
        video="/videos/eye-lashes.mp4"
        image="/images/img-container.jpg" 
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        dict={dict}
        locale={locale}
        title={
          isRTL
            ? "نظرة عامة على تجربة الرموش الافتراضية"
            : "Overview Of The Lashes VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? `ما هي تجربة الرموش الافتراضية؟
              حل تجميلي ذكي مدعوم بتقنيات الذكاء الاصطناعي والواقع المعزز، يتيح للمستخدمين تجربة أنماط متعددة من الرموش فورًا باستخدام الكاميرا المباشرة أو الصور ومقاطع الفيديو المرفوعة. تقوم التقنية بمحاكاة الرموش على العينين بدقة عالية، مما يمنح نتائج واقعية للغاية دون الحاجة إلى تطبيق أي منتج فعليًا.`
            : `What Is the Virtual Lash Try-On?
              A smart beauty solution powered by AI and AR technologies that allows users to try multiple lash styles instantly using their live camera or uploaded media. The technology accurately simulates lashes on the eyes, delivering highly realistic results without applying any physical product.`,
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "تبسط قرار الشراء، وتبني الثقة، وتحول التردد إلى استكشاف تفاعلي يدفع نحو الشراء."
            : "It simplifies the buying decision, builds trust, and transforms hesitation into interactive exploration that drives purchases.",
        }}
      />
      <TechFeaturesLashes
        dict={dict}
        leftColumnFeatures={techFeaturesData.lashes.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.lashes.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في الجمال الذين يتطلعون إلى عرض منتجات العيون افتراضياً بطريقة إبداعية وجذابة."
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase eye products virtually in a creative and engaging way."
        }
        techName={dict.lashes.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LashesPageClient;
