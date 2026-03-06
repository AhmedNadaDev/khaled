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

interface SunglassesPageClientProps {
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

const SunglassesPageClient = ({ dict, locale }: SunglassesPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "رفع التفاعل ومدة التصفح",
        en: "Boost engagement and session time",
      },
      desc: {
        ar: "التجربة التفاعلية تدفع المستخدم لاكتشاف المزيد من الموديلات بسهولة.",
        en: "An interactive journey that keeps users exploring more products.",
      },
    },
    {
      title: {
        ar: "تقليل المرتجعات",
        en: "Reduce return rates",
      },
      desc: {
        ar: "محاكاة دقيقة تقلل التوقعات غير الواقعية بعد الشراء.",
        en: "Accurate simulation minimizes surprises post-purchase.",
      },
    },
    {
      title: {
        ar: "تحسين معدل التحويل",
        en: "Increase conversion rates",
      },
      desc: {
        ar: "عميل يرى النتيجة الواقعية... يشتري بثقة.",
        en: "The more interactive the experience, the higher the conversion potential.",
      },
    },
    {
      title: {
        ar: "محتوى تسويقي غني",
        en: "Marketing-ready visual content",
      },
      desc: {
        ar: "صور واقعية جاهزة لدعم الحملات والمحتوى التفاعلي مع المؤثرين.",
        en: "Realistic previews perfect for influencer campaigns and promotions.",
      },
    },
    {
      title: {
        ar: "بناء ولاء وثقة المستخدم",
        en: "Build trust and brand loyalty",
      },
      desc: {
        ar: "تجربة شخصية تعزز العلاقة بين العميل والعلامة.",
        en: "Personalized experiences lead to deeper customer connections.",
      },
    },
    {
      title: {
        ar: "تحليلات متقدمة",
        en: "Actionable insights",
      },
      desc: {
        ar: "فهم أفضل لتفضيلات العملاء وأنماط التفاعل.",
        en: "Track preferences and behavior to fine-tune product offerings.",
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
        suiteName={isRTL ? "النظارات الشمسية " : "Sunglasses"}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          isRTL
            ? "اختار نظارتك فوراً، بحجمها الحقيقي، وبدون تردد."
            : "Try It On Instantly, In True To Size Precision, No Guesswork Needed" //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة تسوّق مدفوعة بالتفاعل، حيث يمكنهم تجربة النظارات الشمسية مباشرة على وجوههم، بدقة عالية تحاكي الانعكاسات، الزوايا، والملاءمة الواقعية، دون زيارة المتجر."
            : "Deliver an immersive shopping experience where customers can try sunglasses directly on their faces, in real time. With precise reflections, shadows, and realistic fit, all without visiting a store" //
        }
        video="/videos/head-sunglasses.mp4"
          image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        videoSrc="/videos/glases tech_1_1.mp4"
        title={
          isRTL
            ? "نظرة عامة على تجربة النظارات الشمسية الافتراضية"
            : "Overview Of The Sunglasses VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة النظارات الشمسية؟"
            : "What Is Sunglasses VTO?", //
          content: isRTL
            ? "حل ذكي للواقع المعزز مدعوم بالذكاء الاصطناعي يتيح للمستخدمين تجربة النظارات الشمسية افتراضياً، مع محاذاة سلسة لملامح الوجه."
            : "An intelligent, AI-powered augmented reality solution that enables users to virtually try on sunglasses, with seamless alignment to facial features.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "لا يشتري المتسوقون الإطار فقط، بل يشترون كيف يبدو عليهم. تقصر تجربة النظارات الشمسية عملية اتخاذ القرار وتمنح العلامات التجارية القوة لعرض منتجاتها بأكثر الطرق إقناعاً وتفاعلية."
            : "Shoppers don't just buy the frame, they buy how it looks on them. Sunglasses VTO shortens the decision-making process and gives brands the power to showcase their products in the most convincing and interactive way.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد حقيقية للمقياس"
              : "True-to-size 3D simulation", //
            description: isRTL
              ? "تعرض النظارات الشمسية بمقياس دقيق، مع عرض دقيق للظلال والانعكاسات"
              : "Displays sunglasses at accurate scale, with precise rendering of shadows and reflections", //
          },
          {
            title: isRTL ? "تبديل فوري للنموذج" : "Instant model switching", //
            description: isRTL
              ? "تصفح بين العدسات، والإطارات، وخيارات الألوان بنقرة واحدة"
              : "Browse between lenses, frames, and color options with a single tap", //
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
            title: isRTL ? "حركة في الوقت الفعلي" : "Real-time motion", //
            description: isRTL
              ? "تتعدل الإطارات ديناميكياً لحركات الرأس"
              : "Frames adjust dynamically to head movements", //
          },
          {
            title: isRTL
              ? "شامل لجميع أشكال الوجه وألوان البشرة"
              : "Inclusive for all face shapes and skin tones", //
            description: isRTL
              ? "يقدم تجربة سلسة ومتسقة عبر جميع الأجهزة والمستخدمين."
              : "Delivers a smooth, consistent experience across all devices and users.", //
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
            ? "مصممة لمراكز البصريات لعلامات الإكسسوارات، ومنصات التجارة الإلكترونية، وتجار تجزئة الإكسسوارات عبر الإنترنت، ومنسقي الأزياء، والمؤثرين الذين يتطلعون لعرض إكسسوارات الوجه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for accessories brands, e-commerce platforms, online accessory retailers, stylists, and influencers looking to showcase face accessories virtually in a creative and engaging way" //
        }
        techName={isRTL ? "النظارات الشمسية" : "Sunglasses"}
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

export default SunglassesPageClient;
