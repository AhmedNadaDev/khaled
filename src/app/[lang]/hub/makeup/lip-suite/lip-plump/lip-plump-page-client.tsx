"use client";

import { Footer } from "@/components/templates/footer";
import LipPlumpOverviewSection from "@/components/sections/lip-plump-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LipPlumpPageClientProps {
  dict: {
    lipPlump: {
      techName: string;
      title: string;
      description: string;
    };
    techHero?: {
      plansAndPrices: string;
      tryDemo: string;
    };
    techFeatures?: any;
    techBenefits?: any;
    techCTA?: any;
    suiteReadyToLaunch?: {
      title: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      getWebSDK: string;
      getMobileSDK: string;
    };
  };
  locale: string;
}

const LipPlumpPageClient = ({ dict, locale }: LipPlumpPageClientProps) => {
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
  suiteName={isRTL ? "الشفاه الافتراضيه" : "Lip Plump"}
  tagText={isRTL ? "نفخ" : "VTO"}
  isSuite={false}
  title={
    dict.lipPlump?.hero?.title ||
    (isRTL
      ? "شفاه أكثر امتلاءً وجاذبية فوراً"
      : "Fuller, More Attractive Lips Instantly")
  }
  description={
    dict.lipPlump?.hero?.description ||
    (isRTL
      ? "أداة جمال ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز تتيح للمستخدمين معاينة تأثيرات تضخيم الشفاه وتأثيرات اللون والملمس في الوقت الفعلي"
      : "A smart beauty tool powered by AI and AR that lets users preview lip plumping, augmentation, color & texture effects in real time")
  }
  video="/videos/lip-plump.mp4"
  dict={dict}
  locale={locale}
/>
      <LipPlumpOverviewSection dict={dict} locale={locale} />
      <TechFeatures
        paddedColumn="left"
        rightColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة سلسة بدون تأخير"
              : "Seamless Simulation with Zero Lag",
            description: isRTL
              ? "عرض فوري وسلس لتجربة تفاعلية عبر جميع الأجهزة."
              : "Instant, smooth rendering for an engaging experience across all devices.",
          },
          {
            title: isRTL
              ? "تكييف عالمي للون البشرة والإضاءة"
              : "Universal Skin Tone & Lighting Adaptation",
            description: isRTL
              ? "يتكيف تلقائياً مع أي لون بشرة، وبيئة إضاءة، ونوع جهاز للحصول على نتائج واقعية"
              : "Automatically adjusts to any skin tone, lighting environment, and device type for realistic results",
          },
          {
            title: isRTL ? "حفظ ومشاركة" : "Save & Share",
            description: isRTL
              ? "يمكن للمستخدمين حفظ مظهرهم المعزز أو مشاركته فوراً"
              : "Users can save their augmented look or share it instantly",
          },
        ]}
        leftColumnFeatures={[
          {
            title: isRTL
              ? "معاينة واقعية لشفاه ممتلئة"
              : "True-to-life Preview of Fuller lips",
            description: isRTL
              ? "يمنح المستخدمين معاينة واقعية مع لمسة من اللون المخصص - مما يدفع قرارات الشراء الواثقة."
              : "Gives users a realistic preview with a splash of custom color – driving confident purchase decisions.",
          },
          {
            title: isRTL
              ? "تحليل الشفاه وتطبيق التأثيرات في الوقت الفعلي"
              : "Real-Time Lip Analysis & Effect Application",
            description: isRTL
              ? "يكتشف بدقة حدود الشفاه الطبيعية لتطبيق تأثيرات النفخ والتكبير واللون بدقة الخبراء."
              : "Precisely detects natural lip contours to apply plumping, augmentation & color effects with expert accuracy.",
          },
          {
            title: isRTL ? "خيارات إدخال متعددة" : "Multiple Input Options",
            description: isRTL
              ? "يعمل مع بث الكاميرا المباشر، الصور المحملة، أو مقاطع الفيديو القصيرة"
              : "Works with live camera feed, uploaded photos, or short videos",
          },
        ]}
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        description={
          isRTL
            ? "مصممة لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، وفناني المكياج، والمؤثرين في مجال الجمال الذين يتطلعون إلى عرض منتجات نفخ الشفاه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase lip plump products virtually in a creative and engaging way"
        }
        techName={dict.lipPlump.techName}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LipPlumpPageClient;