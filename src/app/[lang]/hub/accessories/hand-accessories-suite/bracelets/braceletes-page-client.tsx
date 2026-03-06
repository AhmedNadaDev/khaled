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

interface BraceletsPageClientProps {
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

const BraceletsPageClient = ({ dict, locale }: BraceletsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ومدة التصفّح",
        en: "Increased Engagement and Session Duration",
      },
      desc: {
        ar: "عرض تفاعلي يشجع على استكشاف التصاميم لفترة أطول.",
        en: "Interactive try-ons drive deeper product exploration.",
      },
    },
    {
      title: {
        ar: "تقليل معدلات الإرجاع",
        en: "Reduced Return Rates",
      },
      desc: {
        ar: "عرض دقيق يقلل المفاجآت بعد الشراء.",
        en: "Accurate visual representation minimizes post-purchase surprises.",
      },
    },
    {
      title: {
        ar: "تحسين معدل التحويل",
        en: "Higher Conversion Rates",
      },
      desc: {
        ar: "كلما زادت دقة العرض، زادت فرص إتمام عملية الشراء.",
        en: "Seeing is believing, realistic previews lead to faster buying decisions.",
      },
    },
    {
      title: {
        ar: "تعزيز الثقة والانطباع الأول",
        en: "Stronger First Impression and Trust",
      },
      desc: {
        ar: "تجربة واقعية ترفع من رضا العميل.",
        en: "Personalized, realistic experiences increase customer satisfaction.",
      },
    },
    {
      title: {
        ar: "تحليلات دقيقة لسلوك التفاعل",
        en: "Detailed Behavioral Analytics",
      },
      desc: {
        ar: "فهم تفضيلات العملاء لتحسين العرض والتسويق.",
        en: "Track design preferences, color choices, and engagement patterns to optimize offerings.",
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
        suiteName={isRTL ? "الأساور" : "Bracelets"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? " من التصفح إلى قرار الشراء في لحظات."
            : "From Browsing To Buying, In Seconds" //
        }
        description={
          isRTL
            ? "توفر هذه التقنية لعملائك عرضاً تفاعلياً دقيقاً للأساور على المعصم من خلال محاكاة ثلاثية الأبعاد تعتمد على الذكاء الاصطناعي والواقع المعزز"
            : "This technology delivers an interactive, true-to-size virtual display of bracelets directly on the wrist" //
        }
        video="/videos/hand-bangles.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الأساور الافتراضية"
            : "Overview Of The Bracelets VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الأساور الافتراضية؟"
            : "What Is Bracelets VTO?", //
          content: isRTL
            ? " ما هي؟ أداة ذكية مدعومة بتقنيات الذكاء الاصطناعي والواقع المعزز، تتيح عرضاً واقعياً للأساور على المعصم بتناسق كامل مع شكل اليد وحركتها، عبر الكاميرا أو صورة مرفوعة."
            : "A smart solution powered by AI and AR that allows a realistic 3D try-on experience for bracelets. It automatically aligns with the wrist shape and natural hand movement using a live camera feed or uploaded image.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why Does It Matter?", //
          content: isRTL
            ? " في عالم المجوهرات الرقمية، الصور الثابتة لا تنقل التفاصيل بدقة. هذه التجربة تتيح تصوراً بصرياً واقعياً يدعم قرار الشراء بثقة، ويقلل من التردد"
            : "In digital jewelry retail, static images don't capture the full picture. This solution provides a true-to-life visualization that builds trust and reduces hesitation during the decision-making process.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "عرض ثلاثي الأبعاد بالحجم والموقع الفعلي"
              : "True-to-scale 3D visualization",
            description: isRTL
              ? "محاكاة دقيقة لتناسق السوار على المعصم."
              : "Accurate simulation of bracelet fit on the wrist.",
          },
          {
            title: isRTL
              ? "دعم الكاميرا، الصور، والفيديوهات"
              : "Supports camera, images, and videos",
            description: isRTL
              ? "تجربة فورية بدون إعدادات أو خطوات معقّدة."
              : "Instant experience without complex setup or steps.",
          },
          {
            title: isRTL ? "تتبع حيّ للحركة" : "Real-time motion tracking",
            description: isRTL
              ? "تفاعل ديناميكي يعكس الانطباع الحقيقي مع كل حركة أو تغيّر في الزاوية."
              : "Dynamic interaction reflecting realistic movement and angle changes.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "تبديل مرن بين التصاميم والمعادن"
              : "Flexible switching between designs and metals",
            description: isRTL
              ? "تصفح سلس لأساور متنوعة مصنوعة من مواد مثل الفضة والذهب والنحاس والفولاذ المقاوم للصدأ."
              : "Seamless browsing of bracelets made from silver, gold, brass, and stainless steel.",
          },
          {
            title: isRTL ? "إمكانية الحفظ والمشاركة" : "Save and share option",
            description: isRTL
              ? "دعم اتخاذ القرار عبر مشاركة الإطلالة أو الاحتفاظ بها."
              : "Support decision-making by sharing or saving the look.",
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
            ? "مصممة لعلامات المجوهرات، ومنصات التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، ومؤثرين الأزياء الذين يرغبون في السماح للعملاء بتجربة الأساور افتراضياً وتجربة الأنماط قبل الشراء."
            : "Designed for jewelry brands, e-commerce platforms, online retailers, and fashion influencers who want to let customers virtually try on bracelets and experience styles before buying." //
        }
        techName={isRTL ? "الأساور" : "Bracelets"}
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

export default BraceletsPageClient;
