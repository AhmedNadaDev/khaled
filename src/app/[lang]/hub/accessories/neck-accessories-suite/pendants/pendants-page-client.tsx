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

interface PendantsPageClientProps {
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

const PendantsPageClient = ({ dict, locale }: PendantsPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: isRTL ? "زيادة مدة التفاعل" : "Increases Session Time",
      desc: isRTL
        ? "تحفّز المحاكاة التفاعلية المستخدمين على الاستمرار في التصفح لفترة أطول."
        : "Interactive VTO keeps users engaged and browsing longer.",
    },
    {
      title: isRTL ? "تقليل معدلات الإرجاع" : "Reduces Returns",
      desc: isRTL
        ? "العروض الواقعية تؤدي إلى توقعات أكثر دقة وتقليل حالات عدم الرضا."
        : "Realistic visuals lead to better expectations and fewer mismatches.",
    },
    {
      title: isRTL
        ? "تحسين اكتشاف الأشكال الجديدة"
        : "Improves Style Discovery",
      desc: isRTL
        ? "تشجع المستخدمين على تجربة أنواع العقود التي قد لا يفكرون بها عادةً."
        : "Encourages users to explore pendant types they may not typically consider.",
    },
    {
      title: isRTL
        ? "ملاءمة شخصية لكل مستخدم"
        : "Personalized Fit for Each User",
      desc: isRTL
        ? "تخصص التجربة لتناسب شكل العنق والجسم لكل مستخدم مما يجعل التجربة أكثر تأثيرًا."
        : "Tailors try-on to individual necklines and body shape for more meaningful experiences.",
    },
    {
      title: isRTL
        ? "تعزيز المشتريات بثقة"
        : "Drives Conversions with Confidence",
      desc: isRTL
        ? "الرؤية تولّد الثقة لذلك فالمعاينة الافتراضية تحوّل التردد إلى قرار شراء."
        : "Seeing is believing — virtual previews turn indecision into purchase.",
    },
    {
      title: isRTL ? "متوافق مع جميع الأجهزة" : "Compatible Across Devices",
      desc: isRTL
        ? "يعمل بسلاسة على الهواتف الذكية، والأجهزة اللوحية، وأجهزة الحاسوب المحمولة، وشاشات العرض الذكية في المتاجر."
        : "Responsive across smartphones, tablets, laptops, and in-store smart displays.",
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
        suiteName={isRTL ? "المعلقات" : "Pendants"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "قدم لعملائك تجربة محاكاة واقعية مذهلة لارتداء العقود"
            : "Deliver Stunning Pendant Try-On Experience." //
        }
        description={
          isRTL
            ? "دع العملاء يجربون العقود فوراً باستخدام تقنية المحاكاة الافتراضية المدعومة بالذكاء الاصطناعي والواقع المعزز في الوقت الفعلي "
            : "Let Customers try On Pendants Instantly with AI-powered real-time virtual try-On." //
        }
        video="/videos/neck-chokers.mp4"
          image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة المعلقات الافتراضية"
            : "Overview Of Pendants VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة المعلقات الافتراضية؟"
            : "What Is Pendants VTO?", //
          content: isRTL
            ? " هي أداة محاكاة افتراضية مدعومة بالذكاء الاصطناعي وتقنية الواقع المعزز، تتيح للمستخدمين تجربة أنماط العقود رقمياً في الوقت الفعلي.  تقوم الأداة بتحديد معالم العنق والصدر وتحاكي وضع العقد وحركته بدقة وواقعية عالية."
            : "Pendants VTO is a virtual try-on solution powered by AI and AR that lets users digitally try different pendant styles in real time. It detects neckline contours and simulates pendant positioning and movement with lifelike realism.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "غالبًا ما يفتقر التسوق الإلكتروني للعقود إلى القدرة على تصور الحجم والشكل. تقوم هذه الأداة بسد هذه الفجوة، مما يساعد المستخدمين على معاينة التصاميم على الفور، ويعزز الثقة، ويشجع على الشراء."
            : "Online pendant shopping often lacks the ability to visualize scale, position, and style. This tool bridges that gap, helping users preview designs instantly, boosting confidence, and encouraging conversion.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع العنق والصدر"
              : "Immersive and Personalized Experience",
            description: isRTL
              ? "يتتبع الذكاء الاصطناعي بدقة منطقة العنق والجزء العلوي من الصدر لوضع العقود بطريقة طبيعية."
              : "Offers a highly engaging way to explore different pendant styles.",
          },
          {
            title: isRTL ? "محاكاة واقعية للعقود" : "Real-time Interaction",
            description: isRTL
              ? "يتم عرض ملمس المعادن، ولمعان الأحجار الكريمة، والظلال، وانسياب العقد بشكل واقعي في كل زاوية."
              : "Works instantly via live camera or uploaded image.",
          },
          {
            title: isRTL
              ? "مقارنة أنماط متعددة من العقود"
              : "No App Download Required",
            description: isRTL
              ? "يمكن للمستخدمين عرض العقود المختلفة جنباً إلى جنب، بدءاً من السلاسل البسيطة وحتى القطع الجريئة."
              : "Accessible directly through web browsers for seamless use.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "التكيف مع الإضاءة ولون البشرة"
              : "Smart Neck & Drop Point Detection",
            description: isRTL
              ? "يُضبط العرض تلقائيًا وفقًا للإضاءة المحيطة ولون بشرة المستخدم للحصول على عرض دقيق على جميع الأجهزة."
              : "AI detects neck shape and pendant drop point for precise placement.",
          },
          {
            title: isRTL ? "يدعم مدخلات متعددة" : "Natural Motion Rendering",
            description: isRTL
              ? "يعمل مع الكاميرا الحية، تحميل الصور أو الفيديو القصير."
              : "Natural motion is rendered as the user moves or adjusts the view.",
          },
          {
            title: isRTL ? "لا حاجة لتنزيل تطبيق" : "Instant Style Switching",
            description: isRTL
              ? "يمكن الوصول إليها مباشرة عبر متصفحات الويب لاستخدام سلس."
              : "Easily switch between pendant styles to find the perfect look.",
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
        techName={isRTL ? "المعلقات" : "Pendants"}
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

export default PendantsPageClient;
