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

interface PressOnNailsPageClientProps {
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

const PressOnNailsPageClient = ({
  dict,
  locale,
}: PressOnNailsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        en: "Longer Product Engagement",
        ar: "زيادة وقت التفاعل داخل المتجر الرقمي",
      },
      desc: {
        en: "Encourages users to explore more styles for a longer time.",
        ar: "التجربة التفاعلية تشجع العملاء على تجربة المزيد من التصاميم.",
      },
    },
    {
      title: {
        en: "Reduced Return Rates",
        ar: "تقليل المرتجعات",
      },
      desc: {
        en: "Minimizes dissatisfaction by showing accurate results pre-purchase.",
        ar: "عرض واقعي يضمن تطابق التصميم مع النتيجة النهائية.",
      },
    },
    {
      title: {
        en: "Higher Conversion Rates",
        ar: "تحسين معدلات التحويل",
      },
      desc: {
        en: "Realistic try-ons lead to quicker and more confident purchases.",
        ar: "تصور دقيق يسهّل اتخاذ القرار ويزيد فرص الشراء.",
      },
    },
    {
      title: {
        en: "Boosts Customer Trust and First Impressions",
        ar: "تعزيز الثقة والانطباع الأول",
      },
      desc: {
        en: "A personalized experience that builds brand loyalty.",
        ar: "تجربة شخصية تترك انطباعًا أقوى وتدعم الولاء للعلامة.",
      },
    },
    {
      title: {
        en: "Advanced Interaction Analytics",
        ar: "تحليلات دقيقة لسلوك التفاعل",
      },
      desc: {
        en: "Track user preferences to improve design and targeting.",
        ar: "فهم تفضيلات العملاء يساعد في تطوير التصاميم والاستهداف.",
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
        suiteName={isRTL ? " الأظافر اللاصقة" : "Press-On Nails"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"} //
        title={
          isRTL
            ? "من مجرد تصميم إلى عرض واقعي على اليد."
            : "From Static Design, To Realistic Wear On Hand Experience" //
        }
        description={
          isRTL
            ? "قدّم لعملائك تجربة عرض فوري ودقيق لتصاميم الأظافر اللاصقة، بالحجم الحقيقي والشكل الطبيعي على اليد."
            : "Give your customers an instant, true-to-size simulation of press-on nail designs" //
        }
        video="/videos/nails-pressonnails.mp4"
        image="/images/img-container.jpg"
        showMedia 
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة أظافر التركيب الافتراضية"
            : "Overview Of Press-On Nails VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الأظافر اللاصقة الافتراضية؟"
            : "What Is It?", //
          content: isRTL
            ? " أداة ذكية تتيح تجربة عرض واقعي لتصاميم الأظافر اللاصقة، من خلال محاكاة ثلاثية الأبعاد تنسجم مع شكل اليد وحركة الأصابع, عبر الكاميرا الحية أو من خلال صورة أو فيديو مرفوع."
            : "A smart and interactive tool powered by AI and AR that lets users try on full press-on nail designs in real-time. The simulation perfectly matches the user's hand shape and finger movement via live camera, uploaded photo, or video.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " تصميم الأظافر وحده لا يكفي, العملاء بحاجة لرؤيته على أيديهم. تجربة الأظافر اللاصقة الافتراضية توفر تجربة تفاعلية تقرب المنتج من المستخدم، وتُسرع اتخاذ القرار بثقة أكبر."
            : "Design visuals alone aren't enough, shoppers want to see how the nails look on their own hands. Press-On Nails VTO delivers a personalized, confidence-boosting experience that drives faster decisions.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد بالحجم الفعلي"
              : "True-to-size 3D Simulation",
            description: isRTL
              ? "عرض دقيق لتصميم الأظافر اللاصقة على اليد مباشرة."
              : "Accurate display of nail designs in real proportions and position",
          },
          {
            title: isRTL
              ? "تتبع تلقائي لحركة اليد والأصابع"
              : "Auto Tracking of Hand & Finger Movement",
            description: isRTL
              ? "تفاعل ديناميكي يُظهر التصميم كما يبدو في الواقع."
              : "Dynamic display that responds to natural hand gestures",
          },
          {
            title: isRTL
              ? "تبديل مرن بين التصاميم والأطوال"
              : "Instant Switching Between Designs",
            description: isRTL
              ? "استعراض أشكال متعددة وألوان مختلفة."
              : "Browse multiple shapes and styles",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "تجربة عبر الكاميرا، الصور، أو الفيديوهات"
              : "Live Camera, Photo & Video Support",
            description: isRTL
              ? "خيارات مرنة لتجربة سلسة وسريعة بدون أي إعدادات معقّدة."
              : "Try-on made simple, no complex setup required",
          },
          {
            title: isRTL ? "إمكانية الحفظ والمشاركة" : "Save & Share",
            description: isRTL
              ? "خيارات لحفظ الإطلالة أو مشاركتها قبل اتخاذ قرار الشراء."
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
            ? " لعلامات التجميل، ومتاجر منتجات الأظافر، ومنصات التجارة الإلكترونية، والمؤثرين في مجال الجمال، لتمكين العملاء من تجربة الأظافر اللاصقة افتراضياً والحصول على تجربة تسوق شخصية."
            : "Built for beauty brands, nail products retailers, e-commerce platforms, and beauty influencers who want to let customers virtually try different Press-On Nails for a personalized shopping experience." //
        }
        techName={isRTL ? "أظافر التركيب" : "Press-On Nails"}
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

export default PressOnNailsPageClient;
