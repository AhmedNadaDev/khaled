"use client";

import { Footer } from "@/components/templates/footer";
import FoundationOverviewSection from "@/components/sections/foundation-overview-section";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesFoundation from "@/components/templates/tech-features-foundation";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface FoundationPageClientProps {
  dict: {
    foundation: {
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

const FoundationPageClient = ({ dict, locale }: FoundationPageClientProps) => {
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
        suiteName={isRTL ? "كريم الأساس" : "Foundation"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "ساعد عملاءك على اكتشاف درجة اللون المثالية"
            : "Help your customers discover their perfect shade "
        }
        description={
          isRTL
            ? "قدم تجربة تجميل دقيقة وواقعية عبر الويب والجوال، بدون عينات، بدون فوضى، فقط تطابق شخصي خالٍ من العيوب لكل لون بشرة."
            : "Offer a precise and realistic beauty experience across web and mobile, no samples, no mess, just a flawless, personalized match for every skin tone."
        }
        video="/videos/face-foundation.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة كريم الأساس الافتراضية"
            : "Overview Of the Foundation VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? `ما هي تجربة كريم الأساس الافتراضية؟
              تقنية ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز تتيح للمستخدمين تجربة درجات كريم الأساس مباشرة على بشرتهم عبر الكاميرا المباشرة أو الصور ومقاطع الفيديو المرفوعة، بدقة عالية تحاكي النتائج الواقعية تمامًا.`
            : `What Is the Virtual Foundation Try-On?
              An intelligent AI and AR-powered solution that enables users to instantly try multiple foundation shades using a live camera or uploaded images and videos, delivering highly realistic, true-to-skin results.`,
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "يزيل التخمين من رحلة الشراء، ويوفر توصيات فورية وموثوقة للظلال تقلل من التردد وتتجنب خيارات المنتجات غير المناسبة."
            : "It removes guesswork from the buying journey, providing instant, confident shade recommendations that reduce hesitation and avoid unsuitable product choices.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesFoundation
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
        techName={dict.foundation.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default FoundationPageClient;
