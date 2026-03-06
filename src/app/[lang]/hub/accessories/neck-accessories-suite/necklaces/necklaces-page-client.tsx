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

interface NecklacesPageClientProps {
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

const NecklacesPageClient = ({ dict, locale }: NecklacesPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل والاستكشاف",
        en: "Increases Engagement & Exploration",
      },
      desc: {
        ar: "المحاكاة التفاعلية تحفّز المستخدمين على التصفح لفترة أطول.",
        en: "Interactive try-on keeps users browsing and discovering longer.",
      },
    },
    {
      title: {
        ar: "تقليل معدلات الإرجاع",
        en: "Reduces Return Rates",
      },
      desc: {
        ar: "المعاينات الواقعية تضمن توقعات دقيقة وتقلل من الندم بعد الشراء.",
        en: "True-to-life previews ensure customers know exactly what to expect.",
      },
    },
    {
      title: {
        ar: "تشجيع اكتشاف الأنماط الجديدة",
        en: "Encourages Discovery of New Styles",
      },
      desc: {
        ar: "يجرب المستخدمون أنماطاً قد لا يختارونها في العادة.",
        en: "Users try styles they might otherwise skip.",
      },
    },
   
    {
      title: {
        ar: "تعزيز الثقة وزيادة معدلات الشراء",
        en: "Boosts Purchase Confidence & Conversions",
      },
      desc: {
        ar: "عندما يرى العملاء الملاءمة بشكل واقعي، يصبحون أكثر ميلاً للشراء.",
        en: "When customers see the fit, they’re more likely to buy.",
      },
    },
    {
      title: {
        ar: "جاهزية تامة عبر جميع الأجهزة",
        en: "Cross-Device Ready",
      },
      desc: {
        ar: "تعمل بسلاسة عبر الهواتف، والأجهزة اللوحية، وسطح المكتب، والمرايا الذكية في المتاجر.",
        en: "Works seamlessly across mobile, desktop, tablets, and in-store smart mirrors.",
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
        suiteName={isRTL ? "القلائد" : "Necklaces"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "قدم لعملائك تجربة محاكاة واقعية للغاية للقلائد "
            : "Deliver Hyper-Realistic Virtual Try-On Experiences For Necklaces" //
        }
        description={
          isRTL
            ? "قدّم لعملائك تجربة محاكاة واقعية للغاية لارتداء القلائد مدعومة بالذكاء الاصطناعى والواقع المعزز بدون حاجة للتجربة الفعلية وبدون تخمين. فقط أناقة رقمية سلسة."
            : "Let Customers Try Necklaces Instantly with Real-Time AI-Powered VTO. No physical try-ons. Just seamless digital styling." //
        }
        video="/videos/neck-necklace.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}

      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة القلائد الافتراضية"
            : "Overview Of The Necklaces VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة القلائد الافتراضية؟"
            : "What Is Necklaces VTO?", //
          content: isRTL
            ? "أداة رقمية مدعومة بالذكاء الاصطناعي وتقنية الواقع المعزز تتيح للمستخدمين تجربة القلائد افتراضياً في الوقت الفعلي. تكتشف تلقائيًا شكل العنق والصدر ثم تُسقِط القلائد الرقمية بدقة واقعية مذهلة."
            : "Necklaces VTO is an AI+AR-powered digital tool that lets users virtually try on necklaces in real time. It auto-detects neck and chest contours, then overlays lifelike jewelry options with stunning accuracy.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "في التسوق الإلكتروني للمجوهرات، غالباً ما يتردد العملاء بسبب عدم التأكد من الشكل أو الملاءمة. هذه الأداة تزيل الشك، وتعزز الثقة، وتقلل من معدلات الإرجاع."
            : "In online jewelry shopping, customers often hesitate due to uncertainty about how items will look or fit. This VTO removes the guesswork, enhances confidence, and reduces returns.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع شكل العنق والصدر في الوقت الفعلي"
              : "Real-Time Neck & Chest Mapping",
            description: isRTL
              ? "يتتبع الذكاء الاصطناعي شكل عنق المستخدم لوضع القلادة بدقة وطبيعية."
              : "AI tracks the user's neckline to position each necklace naturally and accurately.",
          },
          {
            title: isRTL
              ? "التكيّف مع لون البشرة والإضاءة"
              : "Skin Tone & Lighting Adaptation",
            description: isRTL
              ? "تعدل التقنية مظهر القلادة تلقائياً ليتناسب مع جميع ألوان البشرة وظروف الإضاءة."
              : "Auto-adjusts necklace appearance to complement all skin tones and lighting setups.",
          },
          {
            title: isRTL ? "أنماط إدخال متعددة" : "Multiple Input Options",
            description: isRTL
              ? "تدعم التجربة الكاميرا الحية، تحميل الصور، أو نماذج رقمية."
              : "Works with live camera feed, uploaded photos, or short videos",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة واقعية للغاية للمجوهرات"
              : "Hyper-Realistic Jewelry Simulation",
            description: isRTL
              ? "تعرض التقنية لمعان المعدن والظلال والعمق للحصول على مظهر واقعي."
              : "Displays metal shine, shadows, and depth for a photorealistic result.",
          },
          {
            title: isRTL
              ? "عرض المنتجات جنباً إلى جنب"
              : "Side-by-Side Comparison",
            description: isRTL
              ? "يمكن للمستخدمين مقارنة أنماط القلائد المختلفة لاتخاذ القرار الأفضل."
              : "Users can compare multiple necklace styles to find the perfect match",
          },
          {
            title: isRTL ? "حفظ ومشاركة" : "Save & Share",
            description: isRTL
              ? "يمكن للمستخدمين حفظ مظهرهم المعزز أو مشاركته فوراً."
              : "Users can save their augmented look or share it instantly.",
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
            ? "مصممة لعلامات المجوهرات التجارية، ومنصات التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، والمؤثرين في مجال الموضة الراغبين في عرض الإكسسوارات بشكل افتراضي."
            : "Designed for jewelry brands, e-commerce platforms, online retailers, and fashion influencers looking to showcase accessories virtually." //
        }
        techName={isRTL ? "القلائد" : "Necklaces"}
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

export default NecklacesPageClient;
