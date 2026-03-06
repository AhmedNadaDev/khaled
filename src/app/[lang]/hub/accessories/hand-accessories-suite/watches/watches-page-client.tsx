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

interface WatchesPageClientProps {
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

const WatchesPageClient = ({ dict, locale }: WatchesPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة وقت التفاعل",
        en: "Boosts Engagement Time",
      },
      desc: {
        ar: "تحفز المستخدمين على استكشاف أنماط وألوان وتصاميم متعددة.",
        en: "Virtual try-on keeps shoppers exploring different styles longer.",
      },
    },
    {
      title: {
        ar: "تقليل معدلات الإرجاع",
        en: "Reduces Return Rates",
      },
      desc: {
        ar: "تساعد في اتخاذ قرارات شراء أكثر وعياً وثقة.",
        en: "Seeing fit and style on their own wrist helps users make more informed, confident purchases.",
      },
    },
    {
      title: {
        ar: "تشجيع استكشاف تصاميم جديدة",
        en: "Encourages Discovery of New Designs",
      },
      desc: {
        ar: "تجربة أنماط جريئة أو غير مألوفة دون أي ضغط أو تخمين.",
        en: "Customers are more likely to try bold or unfamiliar styles when there's no pressure or guesswork.",
      },
    },
    {
      title: {
        ar: "تجربة مخصصة لكل عميل",
        en: "Delivers Personalized Experience",
      },
      desc: {
        ar: "تجربة مخصصة تعتمد على تفضيلات وسلوك العميل.",
        en: "Tailors the try-on experience based on the customer.",
      },
    },
    {
      title: {
        ar: "زيادة معدل التحويل",
        en: "Increases Conversions",
      },
      desc: {
        ar: "المعاينات الدقيقة تشجع على اتخاذ قرارات شراء أسرع وأكثر ثقة.",
        en: "Seeing is believing, accurate previews encourage faster, more confident buying decisions.",
      },
    },
    {
      title: {
        ar: "متوافق تماماً مع جميع الأجهزة",
        en: "Fully Compatible Across All Devices",
      },
      desc: {
        ar: "يعمل بسلاسة على مختلف الأجهزة وشاشات العرض الذكية داخل المتاجر.",
        en: "Works seamlessly across devices and smart in-store displays.",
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
        suiteName={isRTL ? "الساعات" : "Watches"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "تجربة تسوق رقمية غامرة تزيد من معدلات التحويل"
            : "Immersive, High-Converting Online Watch Shopping" //
        }
        description={
          isRTL
            ? " امنح عملائك إمكانية تجربة الساعات افتراضياً بدقة وسهولة، دون الحاجة إلى مخزون فعلي. لا مزيد من التخمين، لا مزيد من المرتجعات."
            : "Give customers the power to try on watches digitally with precision and ease. No physical inventory required, just immersive, high-converting shopping." //
        }
        video="/videos/hand-watches.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الساعات الافتراضية"
            : "Overview Of The Watches VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الساعات الافتراضية؟"
            : "What Is Watches VTO?", //
          content: isRTL
            ? "  هى محاكاة افتراضية مدعومة بالذكاء الاصطناعي وتقنية الواقع المعزز، تتيح للمستخدمين تجربة ارتداء الساعات في الوقت الفعلي. تكتشف موضع وزاوية المعصم لوضع الساعة بدقة واقعية فائقة، بما في ذلك الظلال والانعكاسات."
            : "Watches VTO is a virtual try-on solution powered by advanced AI and AR that allows users to try on watches in real time. It detects wrist position, and angle to place watches with hyper-realistic accuracy, including shadows and reflections.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "شراء الساعات عبر الإنترنت قد يكون أمراً صعباً، لأن العملاء لا يمكنهم رؤية الشكل أو التصميم على معصمهم. تحل الأداة هذه المشكلة من خلال تقديم معاينات واقعية تعزز ثقة المشتري، وتزيد من التفاعل، وتقلل من معدلات الإرجاع"
            : "Buying watches online can be tricky as customers can't see the shape, or design on their wrist. Watches VTO solves this by offering true-to-life previews that boost buyer confidence, increase engagement, and reduce returns.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "اكتشاف المعصم وتخطيط الملاءمة"
              : "Wrist Detection & Fit Mapping", //
            description: isRTL
              ? "يتتبع الذكاء الاصطناعي المعصم والساعد لمحاذاة وتغيير حجم الساعات بدقة، حتى عندما يكون المعصم مائلاً أو متحركاً."
              : "AI tracks the wrist and forearm to accurately align and scale watches, even when the wrist is angled or in motion.", //
          },
          {
            title: isRTL
              ? "دقة اللون والنمط والميناء"
              : "Color, Style & Dial Accuracy", //
            description: isRTL
              ? "يلتقط عناصر التصميم مثل نمط الوجه، ومجموعات الألوان، ونوع السوار بتفاصيل حية"
              : "Captures design elements like face style, color combinations and band type in vivid detail", //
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
            title: isRTL ? "عرض واقعي للساعة" : "Realistic Watch Rendering", //
            description: isRTL
              ? "تتم محاكاة التشطيبات المعدنية، والأنسجة الجلدية، والظلال، والانعكاسات، وحتى منحنى الحزام للحصول على واقعية بصرية."
              : "Metal finishes, leather textures, shadows, reflections, and even strap curve are simulated for visual realism.", //
          },
          {
            title: isRTL ? "مقارنة الأنماط" : "Style Comparison", //
            description: isRTL
              ? "يمكن للمستخدمين مقارنة أنماط ساعات مختلفة والمقارنة بينها"
              : "Users can compare various watch styles and compare between them", //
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
            ? "مصممة لعلامات الساعات، ومنصات التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، ومؤثرين الأزياء الذين يرغبون في السماح للعملاء بتجربة الساعات افتراضياً وتجربة الأنماط قبل الشراء."
            : "Designed for watch brands, e-commerce platforms, online retailers, and fashion influencers who want to let customers virtually try on timepieces and experience styles before purchasing." //
        }
        techName={isRTL ? "الساعات" : "Watches"}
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

export default WatchesPageClient;
