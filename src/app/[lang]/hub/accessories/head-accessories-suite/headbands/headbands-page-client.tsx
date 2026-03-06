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

interface HeadbandsPageClientProps {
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

const HeadbandsPageClient = ({ dict, locale }: HeadbandsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ووقت التصفّح",
        en: "Boost engagement and browsing time",
      },
      desc: {
        ar: "المستخدمون يقضون وقتًا أطول في استكشاف التصاميم.",
        en: "Customers spend longer exploring your product range.",
      },
    },
    {
      title: {
        ar: "تقليل الإرجاع",
        en: "Lower return rates",
      },
      desc: {
        ar: "المعاينة الواقعية تقلّل من الاختيارات الخاطئة.",
        en: "Accurate visualization reduces post-purchase disappointment.",
      },
    },
    {
      title: {
        ar: "تعزيز تجربة الاكتشاف",
        en: "Encourage product discovery",
      },
      desc: {
        ar: "تشجيع على تجربة تصاميم غير تقليدية.",
        en: "Helps users try styles they may not have considered.",
      },
    },
    {
      title: {
        ar: "زيادة معدلات الشراء",
        en: "Higher conversion rates",
      },
      desc: {
        ar: "ثقة أكبر تعني قرارات شراء أسرع.",
        en: "More confidence = more purchases.",
      },
    },
    {
      title: {
        ar: "توافق تام مع الأجهزة",
        en: "Seamless across all devices",
      },
      desc: {
        ar: "تجربة سلسة على الهاتف، التابلت، الحاسوب.",
        en: "Flawless experience on mobile, tablet, desktop.",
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
        suiteName={isRTL ? "  ربطات الرأس  " : "Headbands"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "طريقة ذكية لاستكشاف الإطلالة المناسبة، فوراً، وبدون تردد."
            : "A Smart Way To Explore The Perfect Headband" //
        }
        description={
          isRTL
            ? " تحوّل هذه التقنية المتقدمة ربطات الرأس من صورة ثابتة إلى تجربة تفاعلية مدعومة بالذكاء الاصطناعي والواقع المعزز، حيث يمكن للمستخدم معاينة شكل وربطة الإكسسوار على وجهه وشعره بدقة، في الوقت الفعلى."
            : "This advanced technology transforms headbands from static images into an interactive, AI-powered and AR-enhanced experience. Users can visualize how different styles look on their face and hair in real-time." //
        }
        video="/videos/head-headbands.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة أطواق الرأس الافتراضية"
            : "Overview Of The Headbands VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة أطواق الرأس الافتراضية؟"
            : "What Is Headbands VTO?", //
          content: isRTL
            ? "  تقنية ذكية تتيح للمستخدم تجربة ربطات الرأس على وجهه وتسريحة شعره، عبر محاكاة واقعية ثلاثية الأبعاد تعكس الحجم، الشكل واللون بدقة."
            : "A smart solution that lets users try on headbands over their face and hairstyle using realistic 3D simulation, adjusting shape, color, and angle with high precision.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? " المنتج البصري لا يُشترى بالوصف فقط، يحتاج العميل إلى رؤية كيف يبدو عليه شخصيًا. هذه التجربة تعزز الثقة وتقلل من التردد قبل الشراء."
            : "Visual accessories aren’t bought on description alone. Customers want to see how it looks on them. This experience builds trust and reduces hesitation before purchase.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع دقيق للوجه والشعر"
              : "Accurate face and hair tracking", //
            description: isRTL
              ? "يحدد ملامح الوجه وخط الشعر للحصول على ملاءمة مثالية"
              : "Maps facial features and hairline for a perfect fit", //
          },
          {
            title: isRTL
              ? "مقارنة الأنماط جنباً إلى جنب"
              : "Side-by-side style comparison", //
            description: isRTL
              ? "التبديل بسهولة بين أطواق رأس متعددة في الوقت الفعلي"
              : "Easily switch between multiple headbands in real time", //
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
              ? "معاينة ثلاثية الأبعاد واقعية"
              : "Realistic 3D preview", //
            description: isRTL
              ? "محاكاة فورية لشكل طوق الرأس وحجمه وموضعه"
              : "Instant simulation of headband shape, size, and position", //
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
        techName={isRTL ? "أطواق الرأس" : "Headbands"}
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

export default HeadbandsPageClient;
