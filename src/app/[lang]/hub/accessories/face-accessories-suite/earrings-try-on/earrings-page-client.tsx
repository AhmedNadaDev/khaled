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

interface EarringsPageClientProps {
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

const EarringsPageClient = ({ dict, locale }: EarringsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ومدة التصفّح",
        en: "Increased Engagement and Time-on-Page",
      },
      desc: {
        ar: "التجربة التفاعلية تشجّع العميلة على استكشاف المزيد من القطع.",
        en: "Interactive experiences encourage users to explore more designs.",
      },
    },
    {
      title: {
        ar: "تقليل المرتجعات",
        en: "Reduced Return Rates",
      },
      desc: {
        ar: "محاكاة واقعية تقلل الفجوة بين التوقع والواقع.",
        en: "Realistic previews help customers choose the right style the first time.",
      },
    },
    {
      title: {
        ar: "تحسين معدل التحويل",
        en: "Higher Conversion Rates",
      },
      desc: {
        ar: "عندما يرى العملاء بنفسهم شكل بالأقراط سيتخدون قرار الشراء بثقة.",
        en: "When users see the final look, they buy with confidence.",
      },
    },
    {
      title: {
        ar: "دعم الحملات التسويقية بمحتوى واقعي",
        en: "Enhanced Marketing Campaigns",
      },
      desc: {
        ar: "صور ومقاطع حية تدعم الإعلانات وحملات المؤثرين.",
        en: "Generate authentic, sharable content for influencer and performance marketing.",
      },
    },
    {
      title: {
        ar: "بناء الثقة والولاء",
        en: "Stronger Brand Loyalty",
      },
      desc: {
        ar: "تجربة شخصية تُعزّز العلاقة بين العميلة والعلامة.",
        en: "Personalized try-ons foster deeper emotional connection with the brand.",
      },
    },
    {
      title: {
        ar: "تحليلات دقيقة لسلوك العملاء",
        en: "Behavioral Insights and Analytics",
      },
      desc: {
        ar: "فهم تفضيلات الأشكال والأنماط لتطوير المنتجات.",
        en: "Track preferences by design, shape, and color to guide inventory and promotion strategies.",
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
        suiteName={isRTL ? "  الأقراط  " : "Earrings"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"} //
        title={
          isRTL
            ? "جرب قبل أن تشتري، وأعد صياغة كيفية بيع الأقراط"
            : "Try Before You Buy, And Reshape How Earrings Are Sold" //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة تفاعلية في الوقت الفعلي تتيح لهم تجربة الأقراط افتراضياً، بمحاذاة مثالية مع ملامح وجوههم"
            : "Offer your customers an interactive, real-time experience that lets them try on earrings virtually, perfectly aligned with their facial features" //
        }
        video="/videos/head-earrings.mp4"
         image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الأقراط الافتراضية"
            : "Overview Of The Earrings VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الأقراط الافتراضية؟"
            : "What Is Earrings VTO?", //
          content: isRTL
            ? " تقنية مدعومة بالذكاء الاصطناعي والواقع المعزز، تتيح للمستخدمات تجربة الأقراط افتراضياً بدقة فائقة، عبر محاكاة ثلاثية الأبعاد تتفاعل مع شكل الوجه، الأذن، والحركة في الوقت الحقيقي."
            : "An advanced AI and AR-powered technology that allows users to virtually try on earrings with high precision. It simulates true-to-life 3D visuals that respond in real-time to face shape, ear contour, and head movement.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " اغلب العملاء يترددون قبل شراء الأقراط عبر الإنترنت بسبب عدم القدرة على تصور الشكل الفعلي. هذه التجربة تُحول القرار من تردد إلى ثقة، عبر عرض واقعي يختصر وقت التصفح ويُحفز على الشراء."
            : "Most of shoppers hesitate to buy earrings online due to uncertainty in fit and look. This experience bridges the gap, turning hesitation into purchase confidence through an ultra-realistic visual preview that accelerates decision-making.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد حقيقية للمقياس"
              : "True-to-Scale 3D Simulation", //
            description: isRTL
              ? "تظهر الأقراط بالحجم الدقيق، مع إضاءة ديناميكية وتتبع للحركة"
              : "Earrings appear in accurate size, with dynamic lighting and motion tracking", //
          },
          {
            title: isRTL
              ? "تصفح فوري عبر الأنماط"
              : "Instant Browsing Across Styles", //
            description: isRTL
              ? "التبديل السلس بين الأقراط الصغيرة، والحلقات، والمتدلية، والمزيد، بنقرة واحدة"
              : "Seamless switching between studs, hoops, drops, and more, in a single tap", //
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
              ? "مستجيب لحركة الرأس والزوايا"
              : "Responsive to Head Movement and Angles", //
            description: isRTL
              ? "تتحرك الأقراط بشكل طبيعي مع رأس المستخدم وتتكيف مع ظروف الإضاءة"
              : "Earrings move naturally with the user's head and adapt to lighting conditions", //
          },
          {
            title: isRTL
              ? "متوافق مع جميع أشكال الوجه وتسريحات الشعر"
              : "Compatible with All Face Shapes and Hair Styles", //
            description: isRTL
              ? "تجارب سلسة وواقعية عبر جميع ألوان البشرة والأجهزة"
              : "Smooth, realistic experiences across all skin tones and devices", //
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
            ? "مصممة لمراكز البصريات لعلامات الإكسسوارات، ومنصات التجارة الإلكترونية، وتجار تجزئة الإكسسوارات عبر الإنترنت، ومنسقي الأزياء، والمؤثرين الذين يتطلعون لعرض إكسسوارات الوجه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for accessories brands, e-commerce platforms, online accessory retailers, stylists, and influencers looking to showcase face accessories virtually in a creative and engaging way"
        }
        techName={isRTL ? "الأقراط" : "Earrings"}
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

export default EarringsPageClient;
