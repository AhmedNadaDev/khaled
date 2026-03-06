"use client";

import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechFeaturesBronzer from "@/components/templates/tech-features-bronzer";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface BronzerPageClientProps {
  dict: {
    bronzer: {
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

const BronzerPageClient = ({ dict, locale }: BronzerPageClientProps) => {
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
        suiteName={isRTL ? "البرونزر" : "Bronzer"}
        isSuite={false}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "امنح عملائك لمسة برونزية تمنح ملامحهم دفئاً بضغطة واحدة."
            : "Let your customers explore a flawless bronzed finish"
        }
        description={
          isRTL
            ? "قدّم لعملائك تقنية تفاعلية قائمة على الذكاء الاصطناعي والواقع المعزز لتجربة تأثيرات البرونزر بدقة وواقعية، عبر الكاميرا المباشرة أو من خلال الوسائط المرفوعة, دون الحاجة لأي منتج فعلي."
            : "Offer a smart, interactive solution powered by AI & AR that allows users to try bronzer shades in real time, through live camera, uploaded photos, or video."
        }
        video="/videos/face-bronzer.mp4"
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
            ? "نظرة عامة على تجربة البرونزر الافتراضية"
            : "Overview Of the Bronzer VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هي تجربة البرونزر الافتراضية؟" : "What Is It?",
          content: isRTL
            ? "تقنية تعمل بالذكاء الاصطناعي والواقع المعزز، تتيح للمستخدمين تجربة فورية لتأثيرات البرونزر المختلفة، من الدرجات الطبيعية إلى اللمسات الدافئة والغنية، مع محاكاة واقعية لتوزيع المنتج على مناطق الوجه المناسبة."
            : "A beauty tech solution powered by AI and AR, enabling users to preview a variety of bronzer effects, from natural warmth to bold depth, with precise application on key facial areas.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "البرونزر لا يضيف لوناً فقط، بل يغير إحساس الإطلالة بالكامل. هذه التجربة تتيح للمستخدم معاينة النتيجة بدقة، ما يعزز ثقته ويزيد احتمالية اتخاذ قرار الشراء."
            : "Bronzer shapes the entire look. This real-time preview empowers customers to find their ideal match and make confident purchase decisions.",
        }}
      />
      <TechFeatures
        image="/images/Fire2.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تحليل تلقائي لملامح الوجه"
              : "Automatic Facial Mapping",
            description: isRTL
              ? "تحديد دقيق للخدود، الجبهة، الأنف، والفك لتوزيع مثالي للبرونزر."
              : "Accurate detection of cheeks, forehead, nose, and jawline for optimal bronzer placement",
          },

          {
            title: isRTL
              ? "محاكاة واقعية مباشرة"
              : "Instant & Realistic Simulation",
            description: isRTL
              ? "عرض فوري للتأثيرات المختلفة دون الحاجة إلى منتجات أو تحميل تطبيقات."
              : "Live, product-free try-on without downloads or delays",
          },
          {
            title: isRTL ? "توافق شامل" : "One-Click Shade Switching",
            description: isRTL
              ? "يعمل على مختلف الأجهزة، ويتناسب مع كافة ألوان البشرة وأشكال الوجه."
              : "Easily toggle between golden, bronze, and deeper tones",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "خيارات إدخال متعددة" : "Universal Compatibility",
            description: isRTL
              ? "يدعم استخدام الكاميرا المباشرة أو الصور والفيديوهات."
              : "Works seamlessly across all devices, lighting conditions, and skin tones",
          },
          {
            title: isRTL ? "تبديل سريع بين الدرجات" : "Multi-Input Support",
            description: isRTL
              ? "تنقل مرن بين الدرجات الطبيعية والذهبية والداكنة بضغطة واحدة."
              : "Supports live camera, uploaded photos, and video.",
          },
          {
            title: isRTL ? "الحفظ والمشاركة" : "Save & Share",
            description: isRTL
              ? "إمكانية حفظ الإطلالة أو مشاركتها مع الآخرين قبل اتخاذ القرار."
              : "Users can save their augmented look or share it instantly",
          },
        ]}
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
        techName={dict.bronzer.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BronzerPageClient;
