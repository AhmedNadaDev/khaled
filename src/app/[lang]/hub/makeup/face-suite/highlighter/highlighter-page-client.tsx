"use client";

import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesHighlighter from "@/components/templates/tech-features-highlighter";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface HighlighterPageClientProps {
  dict: {
    highlighter: {
      techName: string;
      title: string;
      description: string;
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

const HighlighterPageClient = ({
  dict,
  locale,
}: HighlighterPageClientProps) => {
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
        suiteName={isRTL ? "الهايلايتر" : "Highlighter"}
        isSuite={false}
       tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "أضف لمسة تألق لعملائك، دون أى منتج."
            : "Let your customers shine, without applying a single product"
        }
        description={
          isRTL
            ? "قدم تقنية تجميل ذكية وتفاعلية لاستكشاف تأثيرات الهايلايتر بدقة واقعية، مدعومة بالذكاء الاصطناعي والواقع المعزز."
            : "Offer a smart, interactive beauty technology that lets users explore the illuminating effects of highlighter in real time. Powered by AI and AR"
        }
        video="/videos/face-highliter.mp4"
        image="/images/lip-shade.gif"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        dict={dict}
        locale={locale}
        title={
          isRTL
            ? "نظرة عامة على تجربة الهايلايتر الافتراضية"
            : "Overview Of The Highlighter VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "تقنية متقدمة تعتمد على الذكاء الاصطناعي والواقع المعزز، تمكن المستخدم من تجربة تأثيرات الهايلايتر المختلفة على ملامح الوجه، بدقة فورية، وبمظهر واقعي يراعي لون البشرة وتوزيع الضوء."
            : "An AI- and AR-powered beauty technology that simulates different highlighter effects on the face with stunning accuracy, instantly and naturally, adapting to facial features and skin tone.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "اختيار تأثير الهايلايتر المناسب لم يكن أسهل من أي وقت مضى. تمنح هذه التجربة العملاء معاينة واقعية تبني الثقة وتسرع قرار الشراء."
            : "Choosing the right highlighter effect has never been easier. This experience gives customers a realistic preview that builds trust and speeds up the buying decision.",
        }}
      />
      <TechFeaturesHighlighter
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في الجمال الذين يتطلعون إلى عرض منتجات الوجه افتراضياً بطريقة إبداعية وجذابة."
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase face products virtually in a creative and engaging way."
        }
        techName={dict.highlighter.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default HighlighterPageClient;
