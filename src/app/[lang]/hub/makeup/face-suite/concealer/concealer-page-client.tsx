"use client";

import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeaturesConcealer from "@/components/templates/tech-features-concealer";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface ConcealerPageClientProps {
  dict: {
    concealer: {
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

const ConcealerPageClient = ({ dict, locale }: ConcealerPageClientProps) => {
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
        suiteName={isRTL ? "الكونسيلر" : "Concealer"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "ساعد عملائك على اختيار الدرجة المثالية لتغطية العيوب والهالات في ثوانٍ."
            : "Let your customers find their perfect Concealer shade"
        }
        description={
          isRTL
            ? "قدم تجربة كونسيلر فورية وواقعية على الويب أو الجوال، بدون اختبار فعلي، وبدون تردد، فقط تطابق مثالي وثقة في قرار الشراء."
            : "Offer an ultra-realistic Concealer experience across web and mobile, no physical testing, no hesitation, just confidence and a perfect match"
        }
        video="/videos/face-concelar.mp4"
         image="/images/img-container.jpg"
        showMedia
       
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الكونسيلر الافتراضية"
            : "Overview Of the Concealer VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي تجربة الكونسيلر الافتراضية؟" : "What Is It?",
          content: isRTL
            ? "تجربة تفاعلية ذكية تتيح للمستخدم إختيار الكونسيلر الأنسب لبشرته في ثوانٍ. باستخدام الكاميرا أو الصور أوالفيديو، يُطبق الكونسيلر افتراضياً بدقة مذهلة على مناطق الهالات والعيوب، لتظهر النتيجة كأنها واقعية، بدون لمسة واحدة."
            : "An intelligent, interactive experience that helps users correct imperfections and find their ideal concealer shade instantly. Whether using a live camera, uploaded photo, or video, the tool digitally applies concealer with stunning realism to under-eye circles and blemishes, no touch needed.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "اختيار الكونسيلر المناسب من أصعب قرارات التجميل. هذه التقنية تحول التردد إلى تجربة تفاعلية تعزز الثقة وتدعم قرار الشراء."
            : "Choosing the right concealer is one of the toughest beauty decisions. This solution transforms uncertainty into confidence, making the path to purchase seamless and empowering.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeaturesConcealer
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
        techName={dict.concealer.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default ConcealerPageClient;
