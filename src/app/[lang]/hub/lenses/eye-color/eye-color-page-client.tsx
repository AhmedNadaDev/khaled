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

interface EyeColorPageClientProps {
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

const EyeColorPageClient = ({ dict, locale }: EyeColorPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: isRTL
        ? "رفع التفاعل ومدة التصفّح"
        : "Increased Engagement & Time on Site",
      desc: isRTL
        ? "يحفّز المستخدمين على تجربة مزيد من الألوان والأنماط."
        : "Interactive experience encourages deeper exploration.",
    },
    {
      title: isRTL ? "تقليل المرتجعات" : "Fewer Returns",
      desc: isRTL
        ? "معاينة دقيقة تُقلل حالات عدم الرضا بعد الشراء."
        : "Accurate previews reduce post-purchase disappointment.",
    },
    {
      title: isRTL ? "تحسين معدل التحويل" : "Higher Conversion Rates",
      desc: isRTL
        ? "الثقة في المظهر الجديد تُشجع على اتخاذ قرار الشراء فوراً."
        : "Confident users complete purchases more quickly.",
    },
    {
      title: isRTL ? "تسويق ذكي لمنتجات العدسات" : "Smarter Product Marketing",
      desc: isRTL
        ? "تعرض التجربة تأثير الألوان بشكل واقعي ومُقنع."
        : "Showcase lens effects in a compelling and realistic way.",
    },
    {
      title: isRTL ? "تعزيز الثقة والولاء" : "Trust & Loyalty Building",
      desc: isRTL
        ? "تجربة مخصصة تُرسخ العلاقة بين العميل والعلامة."
        : "A personalized journey strengthens brand-customer relationships.",
    },
    {
      title: isRTL ? "تحليلات معمقة" : "Actionable User Insights",
      desc: isRTL
        ? "توفر بيانات مفصلة حول الألوان والسلوك الشرائي."
        : "Collect detailed data on user preferences and behavior.",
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
        suiteName={isRTL ? "لون العيون" : "Eye Color"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "العدسة اللاصقة المثالية … بكل سهولة وثقة"
            : "Find The Perfect Lenses With Confidence" //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة مميزة لتجريب عدسات لاصقة تجميلية أو طبية، مدعومة بالذكاء الاصطناعي وتقنية الواقع المعزز"
            : "Offer an immersive way for customers to try cosmetic or medical contact lenses, powered by AR and AI" //
        }
        video="/videos/lenses-eyecolor.mp4"
        image="/images/img-container.jpg"
        showMedia 
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة لون العيون الافتراضية"
            : "Overview Of Eye Color VTO" //
        }
        whatItIs={{
          title: isRTL ? "ما هي تجربة لون العيون؟" : "What Is It?", // (Button text used as title contextually)
          content: isRTL
            ? " أداة ذكية مدعومة بالذكاء الاصطناعي والواقع المعزز، تتيح للمستخدم تجربة ألوان وعدسات مختلفة على القزحية مباشرة، بتطبيق واقعي يتفاعل مع حركة العين."
            : "An intelligent AR- and AI-powered tool that lets users try different lens colors and styles directly on their irises, offering a realistic overlay that moves with eye direction.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " العدسات تؤثر بشكل مباشر على شكل العين والوجه. تتيح هذه التجربة للعميل اكتشاف ما يناسبه بثقة، مما يقلل التردد ويُسرع من قرار الشراء."
            : "Lenses significantly affect the overall look of the eyes and face. This virtual try-on helps users find their perfect fit with confidence, reducing hesitation and speeding up purchasing decisions.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تحديد تلقائي لموقع العين والقزحية"
              : "Auto-Detection of Eyes & Irises",
            description: isRTL
              ? "تُحلل التقنية ملامح الوجه وتُحدّد العينين بدقة عالية."
              : "AI scans and detects eye position and facial features with high accuracy",
          },
          {
            title: isRTL
              ? "توافق تلقائي مع لون البشرة والإضاءة"
              : "Adaptive to Skin Tone & Lighting",
            description: isRTL
              ? "نتائج واقعية مهما اختلف الجهاز أو البيئة المحيطة."
              : "Delivers natural results across devices and environments",
          },
          {
            title: isRTL
              ? "تبديل مرن بين الألوان والأنماط"
              : "Instant Color & Style Switching",
            description: isRTL
              ? "يستطيع المستخدم مقارنة الشكل بالعدسات وبدونها في لحظة."
              : "Users can compare their look with and without lenses in one click",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد فورية"
              : "Real-Time 3D Simulation",
            description: isRTL
              ? "تراكب دقيق للعدسات يتفاعل مع حركة العين وزاوية النظر."
              : "Hyper-realistic lens overlay that responds to eye movement and angle",
          },
          {
            title: isRTL ? "مدخلات متعددة" : "Multiple Input Options",
            description: isRTL
              ? "يدعم الكاميرا المباشرة، تحميل صورة، أو فيديو قصير."
              : "Supports live camera, photo uploads, or short videos",
          },
          {
            title: isRTL ? "إمكانية الحفظ والمشاركة" : "Save & Share",
            description: isRTL
              ? "يتمكن العميل من حفظ الإطلالة أو مشاركتها قبل الشراء."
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
            ? "صُممت لعلامات التجميل، وتجار مستحضرات التجميل، ومنصات التجارة الإلكترونية، وشركات العدسات اللاصقة، والمؤثرين الذين يرغبون في تمكين العملاء من تجربة ألوان العيون المختلفة افتراضيًا للحصول على تجربة شخصية وجذّابة."
            : "Eye Color VTO technology is built for beauty brands, cosmetic retailers, e-commerce platforms, contact lens companies, and influencers who want to let customers virtually try different eye colors" //
        }
        techName={isRTL ? "لون العيون" : "Eye Color"}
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

export default EyeColorPageClient;
