"use client";

import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import MascaraOverviewSection from "@/components/sections/mascara-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesMascara from "@/components/templates/tech-features-mascara";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface MascaraPageClientProps {
  dict: {
    mascara: {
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

const MascaraPageClient = ({ dict, locale }: MascaraPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    mascara: {
      leftColumnFeatures: dict.mascara.features.leftColumn,
      rightColumnFeatures: dict.mascara.features.rightColumn,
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
        suiteName={isRTL ? "ماسكارا" : "Mascara"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={dict.mascara?.hero?.title || dict.mascara.title}
        description={
          dict.mascara?.hero?.description || dict.mascara.description
        }
        video="/videos/eye-mascara.mp4"
        image="/images/img-container.jpg" 
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الماسكارا الافتراضية"
            : "Overview Of The Mascara VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "أداة تجميل ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز تحاكي تأثيرات الماسكارا المختلفة في الوقت الفعلي. يحدد النظام العيون والرموش بدقة، ثم يطبق تأثير الماسكارا المختار فوراً بمظهر طبيعي وسلس."
            : "A smart beauty tool powered by AI and AR that simulates the effects of various mascaras in real-time. The system accurately identifies the eyes and lashes, then applies the selected mascara effect instantly with a seamless, natural look.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "تلعب الرموش دوراً رئيسياً في تحديد أي مظهر مكياج. تبني التجربة الافتراضية الثقة، وتزيل التردد، وتساعد في تسريع قرارات الشراء الواثقة."
            : "Lashes play a key role in defining any makeup look. Virtual try-on builds trust, removes hesitation, and helps speed up confident purchasing decisions.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesMascara
        dict={dict}
        leftColumnFeatures={techFeaturesData.mascara.leftColumnFeatures}
        rightColumnFeatures={techFeaturesData.mascara.rightColumnFeatures}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في الجمال الذين يتطلعون إلى عرض منتجات العيون افتراضياً بطريقة إبداعية وجذابة."
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase eye products virtually in a creative and engaging way."
        }
        techName={dict.mascara.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default MascaraPageClient;
