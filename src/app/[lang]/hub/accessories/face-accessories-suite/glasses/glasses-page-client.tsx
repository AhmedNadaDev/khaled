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

interface GlassesPageClientProps {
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

const GlassesPageClient = ({ dict, locale }: GlassesPageClientProps) => {
  const isRTL = locale === "ar";

  const myBenefitsTranslation = [
    {
      title: {
        en: " Boost engagement and session duration",
        ar: " رفع التفاعل ومدة التصفح",
      },
      desc: {
        en: "The more interactive the experience, the higher the conversion potential.",
        ar: "كلما زادت تفاعلية التجربة، زادت فرص البيع.",
      },
    },
    {
      title: {
        en: " Reduce returns",
        ar: " تقليل المرتجعات",
      },
      desc: {
        en: "Accurate previews help prevent mismatched expectations post-purchase.",
        ar: "التجربة الواقعية تقلل من اختيار الإطار غير المناسب.",
      },
    },
    {
      title: {
        en: " Improve conversion rates",
        ar: " تحسين معدل التحويل",
      },
      desc: {
        en: "When customers see how it fits, they buy with confidence.",
        ar: "العميل الذي يرى الشكل النهائي بدقة... يشتري بثقة.",
      },
    },
    {
      title: {
        en: " Enrich marketing campaigns with real content",
        ar: " دعم الحملات التسويقية بمحتوى حيّ",
      },
      desc: {
        en: "High-quality, authentic visuals ready for influencer collaborations and digital ads.",
        ar: "صور وفيديوهات واقعية جاهزة لحملات المؤثرين والإعلانات.",
      },
    },
    {
      title: {
        en: " Build user trust and brand loyalty",
        ar: " بناء ولاء وثقة المستخدم",
      },
      desc: {
        en: "A personalized, tech-forward experience builds a stronger emotional connection.",
        ar: "تجربة شخصية تصنع علاقة أقوى بين المستخدم والعلامة.",
      },
    },
    {
      title: {
        en: " Actionable analytics",
        ar: " تحليلات سلوكية دقيقة",
      },
      desc: {
        en: "Gain deep insights into customer preferences and style behavior.",
        ar: "رؤية واضحة لما يفضّله المستخدمون من أشكال ومقاسات.",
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
        suiteName={isRTL ? "النظارات" : "Glasses"}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "أعد تعريف طريقة بيعك، وحوّل الاهتمام إلى فعل حقيقي."
            : "Redefine How You Sell, And Convert Interest Into Action"
        }
        description={
          isRTL
            ? "قدّم تجربة تجربة افتراضية ذكية ومخصصة للنظارات الطبية، تتوافق بدقة مع ملامح وجه المستخدم وحركاته. كل ذلك دون الحاجة لزيارة متجر فعلي."
            : "Deliver an intelligent, personalized virtual try-on experience for prescription glasses, aligned precisely with the user’s facial features and movement. All without the need to visit a physical store."
        }
        video="/videos/head-glasses.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        // videoSrc="/videos/realglases tech_1_1.mp4"
        title={
          isRTL
            ? "نظرة عامة على تجربة النظارات الافتراضية"
            : "Overview Of The Glasses VTO"
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة النظارات الافتراضية؟"
            : "What Is Glasses VTO?",
          content: isRTL
            ? "تقنية متقدمة تعتمد على الذكاء الاصطناعي والواقع المعزز، تتيح للمستخدم تجربة النظارات افتراضياً بمحاكاة فورية متوافقة مع ملامح الوجه والزوايا الطبيعية."
            : "An advanced AI and AR-powered technology that allows users to virtually try on eyewear and sunglasses with high precision. It simulates true-to-life 3D models that adapt in real-time to facial features, head size, and user movement.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why Does It Matter?",
          content: isRTL
            ? "العملاء يريدون ما يناسبهم بدقة. هذه التقنية تمنحهم ثقة في اتخاذ القرار، وتحوّل تجربة الشراء إلى عملية مخصصة، تفاعلية، ومقنعة خلال لحظات."
            : "Buying eyewear online is challenging due to fit and style concerns. This experience overcomes those barriers, turning hesitation into purchase confidence through an ultra-realistic visual preview that accelerates decision-making.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة واقعية بحجم فعلي"
              : "True-to-Scale 3D Simulation",
            description: isRTL
              ? "تُركب الإطارات بدقة على الوجه مع تفاعل تلقائي مع الحركة."
              : "Glasses appear in accurate size, with realistic lens reflections, shadows, and frame details.",
          },
          {
            title: isRTL
              ? "تتبع حي لحركة الرأس وتغير الزاوية"
              : "Precise Face and Eye Detection",
            description: isRTL
              ? "النظارات تتفاعل تلقائيًا مع كل تغيير بسيط في الحركة أو الإضاءة."
              : "Maps facial features and pupillary distance (PD) for optimal fit and lens alignment.",
          },
          {
            title: isRTL
              ? "استعراض فوري للإطارات والتصاميم"
              : "Multiple Input Options",
            description: isRTL
              ? "يمكن للمستخدم التنقل بسهولة بين مختلف الأشكال والتصميمات."
              : "Works with live camera feed, uploaded photos, or short videos",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "كشف دقيق للوجه والعينين"
              : "Responsive to Head Movement",
            description: isRTL
              ? "يحدد ملامح الوجه والمسافة بين الحدقتين ضمان ملاءمة مثالية ومحاذاة للعدسة."
              : "Eyewear stays naturally positioned as the user turns or tilts their head, offering a realistic view from all angles.",
          },
          {
            title: isRTL
              ? "خيارات إدخال متعددة"
              : "Support for All Eyewear Types",
            description: isRTL
              ? "يعمل مع الكاميرا المباشرة، الصور المحملة، أو مقاطع الفيديو القصيرة"
              : "From prescription glasses to sunglasses, covering a wide range of styles, materials, and lens colors.",
          },
          {
            title: isRTL ? "الحفظ والمشاركة الإطلالة" : "Save & Share",
            description: isRTL
              ? "يمكن للمستخدمين حفظ مظهرهم المعزز أو مشاركته فوراً"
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
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who is this technology built for?"
        }
        description={
          isRTL
            ? "مصممة لمراكز البصريات لعلامات الإكسسوارات، ومنصات التجارة الإلكترونية، وتجار تجزئة الإكسسوارات عبر الإنترنت، ومنسقي الأزياء، والمؤثرين الذين يتطلعون لعرض إكسسوارات الوجه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for accessories brands, e-commerce platforms, online accessory retailers, stylists, and influencers looking to showcase face accessories virtually in a creative and engaging way"
        }
        techName={isRTL ? "النظارات" : "Glasses"}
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

export default GlassesPageClient;
