"use client";

import BlusherOverviewSection from "@/components/sections/blusher-overview-section";
import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesBlusher from "@/components/templates/tech-features-blusher";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface BlusherPageClientProps {
  dict: {
    blusher: {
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

const BlusherPageClient = ({ dict, locale }: BlusherPageClientProps) => {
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
        suiteName={isRTL ? "أحمر الخدود" : "Blusher"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "دع عملاءك يكتشفون درجتهم المثالية، فوراً"
            : "Let your customers discover their perfect shade, instantly "
        }
        description={
          isRTL
            ? "قدم تجربة تفاعلية وواقعية للغاية تتيح للمستخدمين تجربة درجات مختلفة من أحمر الخدود باستخدام تقنيات الذكاء الاصطناعي والواقع المعزز"
            : "Offer an interactive, hyper-realistic experience that allows users to try on different blush tones using AI and AR technology"
        }
        video="/videos/face-blusher.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة أحمر الخدود الافتراضية"
            : "Overview Of The Blusher VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "حل ذكي مدعوم بالواقع المعزز والذكاء الاصطناعي يتيح للمستخدمين تجربة درجات أحمر خدود مختلفة مباشرة على وجوههم في الوقت الفعلي، مع تكيف كامل مع لون البشرة وبنية الوجه."
            : "A smart AR- and AI-powered solution that lets users try different blush shades directly on their face in real time, fully adapted to skin tone and facial structure.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "درجة أحمر الخدود الخاطئة قد تفسد المظهر. تساعد هذه التجربة المستخدمين على معاينة الخيارات بدقة، مما يزيد من الثقة ويسرع قرارات الشراء."
            : "The wrong blush shade can ruin a look. This experience helps users preview options accurately, increasing confidence and accelerating purchase decisions.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesBlusher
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
        techName={dict.blusher.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BlusherPageClient;
