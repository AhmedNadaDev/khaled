"use client";

import EyelinerOverviewSection from "@/components/sections/eyeliner-overview-section";
import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesEyeliner from "@/components/templates/tech-features-eyeliner";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface EyelinerPageClientProps {
  dict: {
    eyeliner: {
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

const EyelinerPageClient = ({ dict, locale }: EyelinerPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    eyeliner: {
      leftColumnFeatures: dict.eyeliner.features.leftColumn,
      rightColumnFeatures: dict.eyeliner.features.rightColumn,
    },
  };

  const techOverviewData = {
    eyeliner: {
      techName: dict.eyeliner.techName,
      whatIsText: dict.eyeliner.whatIsText,
      whyMattersText: dict.eyeliner.whyMattersText,
      imageUrl: "/images/hub/3.png",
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
        suiteName={isRTL ? "محدد العيون" : "Eyeliner"}
        tagText={isRTL ? "تجربة الافتراضية": "VTO"}
        isSuite={false}
        title={dict.eyeliner?.hero?.title || dict.eyeliner.title}
        description={
          dict.eyeliner?.hero?.description || dict.eyeliner.description
        }
        video="/videos/eye-liner.mp4"
        image="/images/img-container.jpg" 
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة محدد العيون الافتراضية"
            : "Overview of Eyeliner VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "أداة تجميل ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز تتيح للمستخدمين تجربة أنماط متعددة من محدد العيون مباشرة على جفونهم، مع تطبيق فوري ودقيق."
            : "A smart beauty tool powered by AI and AR that lets users try on multiple eyeliner styles directly on their eyelids, with instant and precise application.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "يعتبر محدد العيون من أدق العناصر المحددة للمكياج. تزيل هذه التجربة التخمين، وتعزز الثقة، وتسرع قرارات الشراء."
            : "Eyeliner is one of the most delicate and defining elements in makeup. This experience removes guesswork, boosts confidence, and speeds up purchase decisions.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesEyeliner
        dict={dict}
        leftColumnFeatures={techFeaturesData.eyeliner.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.eyeliner.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في الجمال الذين يتطلعون إلى عرض منتجات العيون افتراضياً بطريقة إبداعية وجذابة."
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase eye products virtually in a creative and engaging way."
        }
        techName={dict.eyeliner.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyelinerPageClient;
