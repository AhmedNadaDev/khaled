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

interface TiarasPageClientProps {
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

const TiarasPageClient = ({ dict, locale }: TiarasPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ومدة التصفح",
        en: "Increased engagement and session time",
      },
      desc: {
        ar: "التجربة التفاعلية تُبقي العملاء لفترة أطول على المنصة.",
        en: "Interactive experience keeps users exploring longer.",
      },
    },
    {
      title: {
        ar: "تقليل الإرجاع",
        en: "Reduced returns",
      },
      desc: {
        ar: "محاكاة التصميم بدقة تقلّل من قرارات الشراء غير الدقيقة.",
        en: "Accurate previews help prevent dissatisfaction post-purchase.",
      },
    },
    {
      title: {
        ar: "تحفيز الاستكشاف",
        en: "Encourages discovery",
      },
      desc: {
        ar: "يشجّع العملاء على تجربة تيجان متنوعة لم يكونوا يفكرون بها.",
        en: "Inspires users to try styles they wouldn’t have considered.",
      },
    },
    {
      title: {
        ar: "رفع معدل التحويل",
        en: "Boosted conversion rates",
      },
      desc: {
        ar: "ثقة أكبر في الشكل تؤدي إلى قرارات شراء أسرع وأكثر دقة.",
        en: "Seeing the tiara on themselves builds instant buying confidence.",
      },
    },
    {
      title: {
        ar: "توافق تام مع كل الأجهزة",
        en: "Full device compatibility",
      },
      desc: {
        ar: "تجربة سلسة عبر الجوال، التابلت، الكمبيوتر.",
        en: "Seamless experience across mobile, tablet, desktop.",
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
        suiteName={isRTL ? " التيجان " : "Tiaras"}
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "أعد تعريف تجربة تسويق التيجان عبر الإنترنت"
            : "Reimagine How Tiaras Are Sold Online"
        }
        description={
          isRTL
            ? "امنح عملائك طريقة ذكية وتفاعلية لرؤية شكل التاج على رؤوسهم، في الوقت الحقيقي، ومن أي جهاز باستخدام الذكاء الاصطناعي والواقع المعزز."
            : "Deliver a cutting-edge, real-time try-on experience powered by AI and AR, enabling customers to see tiaras on their own heads instantly, from any device, with stunning realism" //
        }
        video="/videos/head-tiaras.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة التيجان الافتراضية"
            : "Overview Of The Tiaras VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة التيجان الافتراضية؟"
            : "What Is Tiaras VTO?", //
          content: isRTL
            ? " تقنية مدعومة بالذكاء الاصطناعي والواقع المعزز، تتيح للعميلات تجربة التيجان افتراضياً على رؤوسهم بدقة ثلاثية الأبعاد، مع محاكاة فورية للحجم، الشكل، الزاوية، وتأثير الإضاءة، عبر الكاميرا المباشرة أو صورة أو فيديو."
            : "Tiaras VTO is an immersive 3D virtual try-on solution that lets users see how tiaras look and fit on their heads, live or via image/video, with precision in size, shape, angle, and lighting.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " التاج إكسسوار دقيق بصرياً، وأثره يعتمد على شكل الوجه، تسريحة الشعر وزاوية الرأس . هذه التقنية تزيل التخمين من تجربة الشراء وتقدّم تمثيلاً بصرياً دقيقاً يعزز ثقة المستخدم."
            : "Tiaras are highly visual and depend on face shape, hairstyle, and positioning. This technology removes uncertainty and builds confidence with accurate, interactive visualization.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع ذكي للرأس وتسريحة الشعر"
              : "Smart head & hairstyle tracking", //
            description: isRTL
              ? "يكتشف بدقة شكل الرأس وخط الشعر لوضع التاج في الموضع المثالي"
              : "Accurately detects head shape and hairline to place the tiara in the ideal position", //
          },
          {
            title: isRTL
              ? "يتكيف مع جميع ألوان البشرة وتسريحات الشعر"
              : "Adapts to all skin tones and hairstyles", //
            description: isRTL
              ? "نتائج مخصصة وفورية دون تعديلات يدوية"
              : "Personalized and instant results without manual adjustments", //
          },
          {
            title: isRTL ? "خيارات إدخال متعددة" : "Multiple Input Options", //
            description: isRTL
              ? "يعمل مع تغذية الكاميرا المباشرة، الصور المحملة، أو مقاطع الفيديو القصيرة"
              : "Works with live camera feed, uploaded photos, or short videos", //
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "تصور ثلاثي الأبعاد واقعي"
              : "Realistic 3D visualization", //
            description: isRTL
              ? "يحاكي الحجم والارتفاع والزوايا واللمعان الحقيقي بدقة عالية"
              : "Simulates real-life size, height, angles, and shine with high precision", //
          },
          {
            title: isRTL ? "مقارنة جنباً إلى جنب" : "Side-by-side comparison", //
            description: isRTL
              ? "التبديل بسهولة بين التصاميم لتقييم الأنسب."
              : "Easily switch between designs to evaluate the best fit.", //
          },
          {
            title: isRTL ? "حفظ ومشاركة" : "Save & Share", //
            description: isRTL
              ? "يمكن للمستخدمين حفظ مظهرهم المعزز أو مشاركته فوراً"
              : "Users can save their augmented look or share it instantly", //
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
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who is this technology built for?"
        }
        description={
          isRTL
            ? "مصممة خصيصاً لعلامات الأزياء، وتجار التجزئة للإكسسوارات، ومتاجر التجارة الإلكترونية، ومنسقي الأزياء الذين يتطلعون لعرض أطواق الرأس افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for fashion brands, accessory retailers, e-commerce stores, and stylists looking to showcase headbands virtually in a creative and engaging way"
        }
        techName={isRTL ? "التيجان" : "Tiaras"}
        dict={dict}
        locale={locale}
      />
      <TechLaunchSection
        button={
          <>
            <GradientButton variant="gradient2" className="hidden sm:block">
              {isRTL ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
            <GradientButton variant="gradient2" className="sm:hidden" fullWidth={true}>
              {isRTL ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </>
        }
        dict={dict}
        locale={locale}
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default TiarasPageClient;
