"use client";

import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesContour from "@/components/templates/tech-features-contour";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ContourPageClientProps {
  dict: {
    contour: {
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

const ContourPageClient = ({ dict, locale }: ContourPageClientProps) => {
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
        suiteName={isRTL ? "كونتور" : "Contour"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "دع عملاءك يكتشفون مظهرهم المنحوت المثالي، في ثوانٍ"
            : "Let your customers discover their ideal sculpted look, in seconds"
        }
        description={
          isRTL
            ? "قدم تجربة تفاعلية وواقعية للغاية تتيح للمستخدمين استكشاف تأثيرات كونتور مختلفة باستخدام تقنيات الذكاء الاصطناعي والواقع المعزز"
            : "Deliver an interactive, hyper-realistic experience that lets users explore different contour effects using AI and AR technology"
        }
        video="/videos/face-contour.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الكونتور الافتراضية"
            : "Overview Of the Contour VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "تقنية ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز، تتيح للمستخدمين تجربة مجموعة متنوعة من أنماط وظلال الكونتور في الوقت الفعلي. تحاكي وضع الظل والضوء بدقة عبر ملامح الوجه."
            : "A smart technology powered by AI and augmented reality, Contour VTO allows users to try a variety of contour styles and shades in real-time. It simulates shadow and highlight placement accurately across facial features.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "الكونتور الخاطئ يمكن أن يغير بنية الوجه بالكامل. توفر هذه التجربة معاينات واقعية تساعد المستخدمين على التسوق بوضوح وثقة."
            : "The wrong contour can change the entire facial structure. This experience offers realistic previews that help users shop with clarity and confidence.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesContour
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
        techName={dict.contour.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ContourPageClient;
