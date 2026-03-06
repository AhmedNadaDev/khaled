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

interface RingsPageClientProps {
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

const RingsPageClient = ({ dict, locale }: RingsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "رفع التفاعل وزمن التصفّح",
        en: "Increased Engagement & Browsing Time",
      },
      desc: {
        ar: "تجربة تفاعلية تدفع المستخدم لاكتشاف مزيد من التصاميم.",
        en: "Interactive experiences drive deeper exploration of product collections.",
      },
    },
    {
      title: {
        ar: "تقليل نسبة المرتجعات",
        en: "Reduced Return Rates",
      },
      desc: {
        ar: "معاينة واقعية تقلل من المفاجآت بعد التسليم.",
        en: "Realistic previews help avoid post-purchase surprises.",
      },
    },
    {
      title: {
        ar: "تحسين معدلات التحويل",
        en: "Higher Conversion Rates",
      },
      desc: {
        ar: "عندما يجرب العميل المنتج يشتري بثقة.",
        en: "When customers see it on their hand, they buy with confidence.",
      },
    },
    {
      title: {
        ar: "بناء ثقة المستخدم وتعزيز الانطباع الأول",
        en: "Stronger Customer Trust & First Impressions",
      },
      desc: {
        ar: "تجربة شخصية تعزز الارتباط بالعلامة.",
        en: "Personalized experiences strengthen brand connection.",
      },
    },
    {
      title: {
        ar: "تحليلات دقيقة لسلوك الشراء",
        en: "Detailed Behavioral Analytics",
      },
      desc: {
        ar: "معرفة تفضيلات العملاء تساعد في تطوير التصاميم والاستهداف.",
        en: "Track preferences, styles, and patterns to inform strategy.",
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
        suiteName={isRTL ? "الخواتم" : "Rings"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "قدّم لعملائك تجربة افتراضية دقيقة للخواتم، تظهر على الإصبع بالحجم الحقيقي، من خلال محاكاة ثلاثية الأبعاد دون الحاجة للمس المنتج أو زيارة المتجر"
            : "The Perfect Ring, Seen, Tried, And Experienced Before Purchase" //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة افتراضية دقيقة للغاية للخواتم. لا حاجة للمس المنتج أو زيارة المتجر، تندمج هذه المحاكاة ثلاثية الأبعاد بسلاسة مع التفاعل في الوقت الفعلي."
            : "Offer your customers a highly accurate virtual try-on for rings. No need to touch the product or visit the store, this 3D simulation blends seamlessly with real-time interaction." //
        }
        video="/videos/hand-rings.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الخواتم الافتراضية"
            : "Overview Of The Rings VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الخواتم الافتراضية؟"
            : "What Is Rings VTO?", //
          content: isRTL
            ? "  أداة تفاعلية متقدمة تستخدم تقنيات الذكاء الاصطناعي والواقع المعزز لعرض الخواتم بشكل واقعي على الأصبع، بما يتوافق مع شكل اليد، والحركة الطبيعية، عبر الكاميرا أو من خلال صورة أو فيديو مرفوع."
            : "An advanced interactive solution powered by AI and AR technologies, this tool displays rings realistically on the finger, matching hand shape, and natural movement, via live camera or an uploaded photo/Video.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "الصور الثابتة لا تُظهر التفاصيل الدقيقة للخاتم أو مدى تناسقه مع الإصبع. هذه التقنية تمنح تصورًا بصريًا فوريًا يساعد العميل على اتخاذ قرار مدروس بثقة وبدون تردد."
            : "Static images don't convey the full details or fit of a ring. This technology provides an instant, visual simulation that builds confidence and removes hesitation from the decision-making process.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد حقيقية للمقياس"
              : "True-to-Size 3D Simulation", //
            description: isRTL
              ? "عرض دقيق لملاءمة الخاتم وموضعه من جميع الزوايا"
              : "Accurate rendering of the ring's fit and positioning from all angles", //
          },
          {
            title: isRTL
              ? "تبديل فوري بين التصاميم والمواد"
              : "Instant Switching Between Designs and material", //
            description: isRTL
              ? "مجموعة واسعة من الخواتم من مواد مختلفة. سواء كانت ذهباً، أو فضة، أو معادن مختلطة حديثة"
              : "Wide selection of rings from different materials. Whether gold, silver, or modern mixed metals", //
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
              ? "تتبع تلقائي لليد والإضاءة"
              : "Automatic Hand & Lighting Tracking", //
            description: isRTL
              ? "استجابة ديناميكية لحركة اليد وتغيرات الإضاءة"
              : "Dynamic response to hand movement and lighting changes", //
          },
          {
            title: isRTL
              ? "متوافق مع جميع ألوان البشرة وأشكال اليد"
              : "Compatible with All Skin Tones & Hand Shapes", //
            description: isRTL
              ? "تجربة سلسة عبر جميع الأجهزة والمتصفحات"
              : "A seamless experience across all devices and browsers", //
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
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        description={
          isRTL
            ? "مصممة لعلامات المجوهرات، ومنصات التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، ومؤثرين الأزياء الذين يرغبون في السماح للعملاء بتجربة الخواتم افتراضياً وتجربة الأنماط قبل الشراء."
            : "Designed for jewelry brands, e-commerce platforms, online retailers, and fashion influencers who want to let customers virtually try on rings and experience styles before buying." //
        }
        techName={isRTL ? "الخواتم" : "Rings"}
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

export default RingsPageClient;
