"use client";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface BanglesPageClientProps {
  dict: {
    lipShade: {
      techName: string;
      title: string;
      description: string;
      hero?: {
        suiteName: string;
        title: string;
        description: string;
      };
    };
    techHero?: {
      plansAndPrices: string;
      tryDemo: string;
    };
    techFeatures: {
      title: string;
      defaultLeftFeatures: { title: string; description: string }[];
      defaultRightFeatures: { title: string; description: string }[];
    };
    techBenefits?: any;
    techCTA: {
      vto: string;
      title: string;
      description: string;
      plansAndPrices: string;
      tryDemo: string;
    };
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      contactUsButton: string;
      launchGates: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchHubs: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchTechnologies: {
        title: string;
        description: string;
        buttonText: string;
      };
      supportedPlatforms: string;
      bestOffer: string;
    };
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

const BanglesPageClient = ({ dict, locale }: BanglesPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: isRTL
        ? "زيادة وقت التفاعل مع المنتج"
        : "Increased Engagement & Time-on-Page",
      desc : isRTL
        ? "العرض التفاعلي يشجع المستخدم على استكشاف التصاميم لفترة أطول."
        : "Interactive visuals encourage deeper exploration of the product range.",
    },
    {
      title: isRTL ? "تقليل نسب الإرجاع" : "Reduced Return Rates",
      desc : isRTL
        ? "التجربة الواقعية تقلل من المفاجآت بعد استلام المنتج."
        : "Accurate visual representation minimizes sizing surprises post-purchase.",
    },
    {
      title: isRTL ? "تحسين معدلات التحويل" : "Higher Conversion Rates",
      desc : isRTL
        ? "كلما زادت دقة العرض، زادت فرص اتخاذ قرار الشراء."
        : "When users see the product on themselves, they buy with confidence.",
    },
    {
      title: isRTL
        ? "تعزيز الثقة والانطباع الأول"
        : "Boosted Trust & First Impressions",
      desc : isRTL
        ? "تجربة مخصصة وواقعية تزيد من رضا المستخدم."
        : "Personalized and realistic experiences drive satisfaction and loyalty.",
    },
    {
      title: isRTL
        ? "تحليلات دقيقة لسلوك التفاعل"
        : "Behavioral Insights & Preference Data",
      desc : isRTL
        ? "بيانات مباشرة حول التصاميم المفضلة، الألوان، والأنماط."
        : "Access real-time data on design preferences and customer behavior.",
    },
  ];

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
        isSuite={false}
        suiteName={isRTL ? "الأساور الدائرية " : "Bangles"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "عرض تفاعلي بحجم واقعي, يغيّر طريقة اتخاذ قرار الشراء."
            : "A True-To-Size Experience That Transforms The Path To Purchase" //
        }
        description={
          isRTL
            ? "تقدم هذه التقنية تجربة افتراضية واقعية للأساور الدائرية، تظهر بدقة على المعصم مع محاكاة دقيقة للحجم، اللون والحركة."
            : "This technology delivers a hyper-realistic virtual try-on for bangles, displaying accurate size, color, and fit on the user's wrist, all without physical interaction or visiting a store." //
        }
        video="/videos/hand-bracelets.mp4"
         image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الأساور الصلبة الافتراضية"
            : "Overview Of The Bangles VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الأساور الصلبة الافتراضية؟"
            : "What Is Bangles VTO?", //
          content: isRTL
            ? "ما هي؟ تقنية مدعومة بالذكاء الاصطناعي والواقع المعزز تتيح تجربة ارتداء أساور البانجل افتراضيًا، من خلال محاكاة ثلاثية الأبعاد واقعية تنسجم مع شكل المعصم، لون البشرة، وحركة اليد."
            : "An AI- and AR-powered solution that enables users to virtually try on bangles with high precision through 3D simulation. The experience adapts to wrist shape and hand movement in real time.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "لماذا هي مهمة؟ الصور وحدها لا تكفي لتقييم التصميم أو المقاس بدقة. توفر هذه التجربة تصوراً واضحاً لحجم السوار ومظهره على اليد، مما يدعم قرار الشراء بثقة ويقلل من التردد."
            : "Static images don't convey true scale or visual fit. This try-on experience bridges the gap between browsing and buying by offering a realistic visual preview that builds confidence and reduces hesitation.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد واقعية"
              : "True-to-Scale 3D Simulation",
            description: isRTL
              ? "عرض مرئي فوري يظهر السوار بالحجم والموقع الفعلي على المعصم."
              : "Bangles appear on the wrist with accurate size and position.",
          },
          {
            title: isRTL
              ? "تجربة باستخدام الكاميرا أو صورة/فيديو"
              : "Automatic Hand",
            description: isRTL
              ? "خيارات متعددة لتجربة المنتج افتراضيًا بدون أي إعدادات معقدة."
              : "The visual reacts in real-time to hand movement.",
          },
          {
            title: isRTL ? "تتبع تلقائي لحركة اليد" : "Multiple Input Options",
            description: isRTL
              ? "عرض ديناميكي يتفاعل مع حركة اليد."
              : "Works with live camera feed, uploaded photos, or short videos",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "تبديل فوري بين التصاميم والأنماط"
              : "Seamless Simulation with Zero Lag",
            description: isRTL
              ? "تصفح سلس لأساور متنوعة مصنوعة من مواد مثل الفضة والذهب والنحاس والفولاذ المقاوم للصدأ."
              : "Instant, smooth rendering for an engaging experience across all devices.",
          },
          {
            title: isRTL
              ? "إمكانية الحفظ والمشاركة"
              : "Instant Switching Between Styles and Materials",
            description: isRTL
              ? "خيارات حفظ اللقطة أو مشاركتها لدعم قرار الشراء."
              : "Seamless browsing of various bangles designs and materials like silver, gold, Brass and Stainless Steel.",
          },
          {
            title: isRTL ? "محاكاة سلسة بدون تأخير" : "Save & Share",
            description: isRTL
              ? "عرض فوري وسلس لتجربة تفاعلية عبر جميع الأجهزة."
              : "Users can save their augmented look or share it instantly",
          },
        ]}
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />

      <TechBenefits
        image="/images/face.png"
        dict={{
          techBenefits: { title: "Benefits", benefits: myBenefitsTranslation },
        }}
        locale={locale}
      />
      <TechCTA
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        description={
          isRTL
            ? " مخصصة لعلامات المجوهرات، ومنصات التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، والمؤثرين في عالم الموضة الذين يرغبون في تمكين العملاء من تجربة الأساور الدائرية افتراضياً واكتشاف الأنماط قبل الشراء. "
            : "Designed for jewelry brands, e-commerce platforms, online retailers, and fashion influencers who want to let customers virtually try on bangles and experience styles before buying." //
        }
        techName={isRTL ? "الأساور الدائرية " : "Bangles"}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection
        button={
          <GradientButton variant="gradient2">
            {isRTL ? "تواصل معنا" : "Contact Us"}
          </GradientButton>
        }
        dict={dict}
        locale={locale}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default BanglesPageClient;
