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

interface NailPolishPageClientProps {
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

const NailPolishPageClient = ({ dict, locale }: NailPolishPageClientProps) => {
  const isRTL = locale === "ar";
const myBenefitsTranslation = [
  {
    title: {
      en: "Boost Engagement & Product Interaction Time",
      ar: "زيادة التفاعل ووقت التصفح",
    },
    desc: {
      en: "Encourages users to explore more shades they might not try in-store.",
      ar: "يشجّع المستخدمين على تجربة المزيد من الألوان",
    },
  },
  {
    title: {
      en: "Reduce Returns",
      ar: "تقليل نسب الإرجاع",
    },
    desc: {
      en: "Realistic previews help manage expectations and minimize color mismatch.",
      ar: "تجربة دقيقة تقلل من الفجوة بين التوقع والواقع.",
    },
  },
  {
    title: {
      en: "Improve Conversion Rates",
      ar: "تحسين معدل التحويل",
    },
    desc: {
      en: "A confident shopper becomes a faster buyer.",
      ar: "تتحول التجربة البصرية إلى قرار الشراء بثقة.",
    },
  },
  {
    title: {
      en: "Build Brand Trust",
      ar: "تعزيز الثقة والانطباع الأول",
    },
    desc: {
      en: "Personalized experience strengthens loyalty and first impressions.",
      ar: "عرض شخصي يُعزز ولاء المستخدم للعلامة.",
    },
  },
  {
    title: {
      en: "Actionable Analytics",
      ar: "تحليلات دقيقة لسلوك المستخدم",
    },
    desc: {
      en: "Get insights into user preferences, top shades, and seasonal trends.",
      ar: "معرفة الألوان والتأثيرات الأكثر تفضيلاً لدعم خطط التطوير.",
    },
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
        suiteName={isRTL ? "طلاء الأظافر" : "Nail Polish"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"} //
        title={
          isRTL
            ? "اللون المناسب يبدأ من تجربة واقعية."
            : "The Right Color Starts With A Real-Time Experience" //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة تفاعلية تحاكي طلاء الأظافر بشكل دقيق، تعرض اللون والتأثير على اليد مباشرة بالحجم، اللمعان، والشفافية الحقيقية."
            : "Offer your customers a highly realistic way to try on nail polish, with accurate simulation of shade, gloss and coverage" //
        }
        video="/videos/nails-nailpolish.mp4"
        image="/images/img-container.jpg"
        showMedia 
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة طلاء الأظافر الافتراضية"
            : "Overview Of The Nail Polish VTO" //
        }
        whatItIs={{
          title: isRTL ? "ما هي تجربة طلاء الأظافر الافتراضية؟" : "What Is It?", //
          content: isRTL
            ? "أداة تفاعلية مدعومة بالذكاء الاصطناعي والواقع المعزز، تتيح تجربة افتراضية لطلاء الأظافر تتناسق مع شكل اليد وحركة الأصابع لتمنح تصوراً دقيقاً للنتيجة النهائية."
            : "A smart AI + AR-powered tool that lets users virtually try nail polish directly on their hands. The simulation adapts to finger shape, and movement, delivering a precise preview of how the polish will actually look.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " الصورة الثابتة لا تُظهر كيف سيبدو اللون الحقيقي على اليد. تجربة طلاء الأظافر الافتراضية تتيح تجربة مرئية واقعية تقلل من التردد وتمنح العميل الثقة في اختياره."
            : "Shoppers don't just want to see polish in a bottle, they want to see it on their skin tone, in their lighting. Nail Polish VTO bridges that gap, turning hesitation into confident purchase decisions.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد دقيقة"
              : "Accurate 3D Color Simulation",
            description: isRTL
              ? "يطبق الطلاء فقط على منطقة الظفر، تاركاً الجلد كما هو"
              : "Applies polish only to the nail area, leaving the skin untouched",
          },
          {
            title: isRTL
              ? "انعكاس ديناميكي لحركة اليد"
              : "Dynamic Reflection to Hand Movement",
            description: isRTL
              ? "يتكيف في الوقت الفعلي مع التغيرات في الحركة"
              : "Adjusts in real time to changes in motion",
          },
          {
            title: isRTL
              ? "تبديل مرن بين الألوان"
              : "Instant Switching Between Shades",
            description: isRTL
              ? "معاينة عدد لا نهائي من الألوان وتأثيرات الطلاء"
              : "Preview infinite colors and polish effects",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "مرونة في الإدخال" : "Real-Time 3D Visualization",
            description: isRTL
              ? "يدعم الكاميرا المباشرة، تحميل الصور، أو الفيديو القصير."
              : "Supports live camera, image upload, or short video.",
          },
          {
            title: isRTL
              ? "توافق مع كل درجات البشرة والأجهزة"
              : "Multi-Input Support",
            description: isRTL
              ? "يتكيف تلقائياً مع أي لون بشرة وبيئة إضاءة ومن أي جهاز"
              : "Automatically adjusts to any skin tone, lighting environment, and device type for realistic results",
          },
          {
            title: isRTL ? "إمكانية الحفظ والمشاركة" : "Save & Share",
            description: isRTL
              ? "لقطات واقعية تساعد في اتخاذ قرار الشراء"
              : "Users can save their augmented look or share it instantly",
          },
        ]}
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />

      <TechBenefits image="/images/face.png" 
      dict={{ techBenefits: { title: "Benefits", benefits: myBenefitsTranslation }, }}
       locale={locale} />
      <TechCTA
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        description={
          isRTL
            ? " لعلامات التجميل، ومتاجر طلاء الأظافر، ومنصات التجارة الإلكترونية، والمؤثرين في مجال الجمال، لتمكين العملاء من تجربة ألوان الأظافر افتراضيًا والحصول على تجربة تسوق شخصية."
            : "Built for beauty brands, nail polish retailers, e-commerce platforms, and beauty influencers who want to let customers virtually try different nail colors for a personalized shopping experience." //
        }
        techName={isRTL ? "طلاء الأظافر" : "Nail Polish"}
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

export default NailPolishPageClient;
