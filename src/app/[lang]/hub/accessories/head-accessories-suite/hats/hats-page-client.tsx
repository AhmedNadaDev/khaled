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

interface HatsPageClientProps {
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

const HatsPageClient = ({ dict, locale }: HatsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ومدة التصفح",
        en: "Boost engagement and browsing time",
      },
      desc: {
        ar: "التجربة التفاعلية تشجّع المستخدمين على استكشاف المزيد من المنتجات.",
        en: "Interactive experiences keep users exploring longer.",
      },
    },
    {
      title: {
        ar: "تقليل معدلات الإرجاع",
        en: "Reduce return rates",
      },
      desc: {
        ar: "المعاينة الواقعية تقلل من المفاجآت بعد الشراء.",
        en: "Realistic previews lower the risk of disappointment.",
      },
    },
    {
      title: {
        ar: "تعزيز تجربة الاكتشاف",
        en: "Inspire discovery",
      },
      desc: {
        ar: "يشجّع العميل على تجربة تصاميم جديدة لم يفكر بها مسبقًا.",
        en: "Encourages customers to explore styles they might not consider otherwise.",
      },
    },
    {
      title: {
        ar: "رفع معدل التحويل",
        en: "Higher conversion rates",
      },
      desc: {
        ar: "عندما يرى العميل القبعة على رأسه، يصبح الشراء قراراً أسهل.",
        en: "Seeing is believing, and buying becomes easier.",
      },
    },
    {
      title: {
        ar: "توافق تام مع الأجهزة",
        en: "Seamless across devices",
      },
      desc: {
        ar: "تجربة سلسة على الهاتف، التابلت، الحاسوب.",
        en: "Fully compatible with mobile, tablet, desktop.",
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
        suiteName={isRTL ? "القبعات" : "Hats"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "أعد تعريف كيفية بيع القبعات عبر الإنترنت."
            : "Redefine How You Sell Hats Online." //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة تفاعلية وواقعية للغاية توضح كيف تبدو القبعة على رؤوسهم، في ثوانٍ، من أي جهاز، مدعومة بالذكاء الاصطناعي والواقع المعزز"
            : "Offer your customers an interactive, hyper-realistic try-on experience that shows how a hat looks on their own head, in seconds, from any device, powered by AI and Augmented Reality" //
        }
        video="/videos/head-hats.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة القبعات الافتراضية"
            : "Overview Of The Hats VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة القبعات الافتراضية؟"
            : "What Is Hats VTO?", //
          content: isRTL
            ? " تقنية ذكية تتيح للمستخدم تجربة القبعات ثلاثية الأبعاد على رأسه مباشرة، مع محاكاة دقيقة للشكل، الزاوية، والحجم باستخدام الكاميرا أو الصور أو الفيديو."
            : "An intelligent solution that allows users to virtually try on 3D hats directly on their head, with accurate simulation of size, angle, and fit using live camera, uploaded photo, or video.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " القبعة من القطع التي يصعب تخيلها بدقة عند الشراء عبر الإنترنت. هذه التقنية تزيل التردد، وتعزّز ثقة المستخدم في اختيار الشكل والمقاس المناسب."
            : "Hats are highly visual and hard to imagine online. This technology removes hesitation by helping users find the right style and fit with confidence.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع ذكي للوجه والشعر"
              : "Smart face & hair tracking", //
            description: isRTL
              ? "يكتشف بدقة شكل الرأس وخط الشعر لوضع القبعة بشكل صحيح"
              : "Precisely detects head shape and hairline to place the hat correctly", //
          },
          {
            title: isRTL
              ? "دعم لجميع أنواع القبعات"
              : "Support for all hat types", //
            description: isRTL
              ? "غير رسمي، رياضي، فاخر، موسمي.. مصممة لكل علامة تجارية ومجموعة"
              : "Casual, sporty, luxury, seasonal.. tailored for every brand and collection", //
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
              ? "محاكاة ثلاثية الأبعاد حقيقية للمقياس"
              : "True-to-scale 3D simulation", //
            description: isRTL
              ? "يعرض بدقة حجم القبعة وزاويتها وإضاءتها للحصول على نتيجة نابضة بالحياة"
              : "Accurately displays the hat's size, angle, and lighting for a life-like result", //
          },
          {
            title: isRTL ? "مقارنة جنباً إلى جنب" : "Side-by-side comparison", //
            description: isRTL
              ? "مقارنة أنماط متعددة فوراً والتبديل بينها بسلاسة"
              : "Compare multiple styles instantly and switch between them seamlessly", //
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
            ? "مخصصة لعلامات الأزياء، ومنصات التجارة الإلكترونية، ومتاجر الإكسسوارات عبر الإنترنت، ومصففي الأزياء، والمؤثرين الذين يرغبون في عرض إكسسوارات الرأس بشكل افتراضي مبتكر وجذاب."
            : "Tailored for fashion brands, accessory retailers, e-commerce stores, and stylists looking to showcase headbands virtually in a creative and engaging way"
        }
        techName={isRTL ? " القبعات  " : "Hats"}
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

export default HatsPageClient;
