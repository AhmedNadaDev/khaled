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
import type { DESTRUCTION } from "dns";

interface ChokersPageClientProps {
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

const ChokersPageClient = ({ dict, locale }: ChokersPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: isRTL ? "زيادة وقت التفاعل" : "Increases Engagement Time",
      desc: isRTL
        ? "يقضي المستخدمون وقتًا أطول في التصفح بفضل التجارب التفاعلية والشخصية."
        : "Users explore longer thanks to interactive and personalized experiences.",
    },
    {
      title: isRTL ? "تقليل معدلات الإرجاع" : "Minimizes Product Returns",
      desc: isRTL
        ? "المعاينات الدقيقة تساعد في تقليل المشكلات المتعلقة بعدم التطابق."
        : "Accurate previews help reduce mismatch issues.",
    },
    {
      title: isRTL ? "تحسين استكشاف المنتجات" : "Improves Style Exploration",
      desc: isRTL
        ? "يشعر المتسوقون بالثقة لتجربة أنماط تشوكر جريئة أو غير تقليدية."
        : "Shoppers feel empowered to try bold or unconventional choker styles.",
    },
    {
      title: isRTL ? "تقديم تنسيق شخصي" : "Delivers Personalized Styling",
      desc: isRTL
        ? "يقوم الذكاء الاصطناعي بتخصيص مكان التشوكر بناءً على شكل عنق كل مستخدم."
        : "AI tailors choker placement based on each user's neckline and body structure.",
    },
    {
      title: isRTL
        ? "تعزيز الثقة في الشراء وزيادة المبيعات"
        : "Boosts Purchase Confidence & Sales",
      desc: isRTL
        ? "المستخدمون الذين يرون الملاءمة والأسلوب في الوقت الفعلي يصبحون أكثر استعداداً للشراء."
        : "Users who see fit and style in real time are more likely to convert.",
    },
    {
      title: isRTL
        ? "متوافق تماماً مع جميع الأجهزة"
        : "Fully Responsive Across Devices",
      desc: isRTL
        ? "مصمم خصيصًا للعمل بسلاسة على الهواتف الذكية، والأجهزة اللوحية، وأجهزة سطح المكتب، والشاشات الرقمية داخل المتاجر."
        : "Optimized for smartphones, tablets, desktops, and in-store digital screens.",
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
        suiteName={isRTL ? "العقود الضيقة" : "Chokers"} //
        tagText={isRTL ? "تجربة الافتراضية  (تشوكر) " : "VTO"}
        title={
          isRTL
            ? "قدّم لعملائك تجربة جريئة وعصرية لارتداء التشوكر"
            : "Bold, Fashion-Forward Choker Try-On Experiences" //
        }
        description={
          isRTL
            ? "دع العملاء يجربون اطواق الرقبة (التشوكر)  فوراً باستخدام تقنية المحاكاة الافتراضية المدعومة بالذكاء الاصطناعي والواقع المعزز من خلال تجربة تسوق رقمية واقعية وممتعة."
            : "Deliver bold, fashion-forward choker try-on experiences through your website, without the need for physical inventory. No second guessing. No returns. Just seamless, hyper-realistic digital jewelry shopping." //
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
            ? "نظرة عامة على تجربة العقود الضيقة الافتراضية"
            : "Overview Of Chokers VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة العقود الضيقة الافتراضية؟"
            : "What Is Chokers VTO?", //
          content: isRTL
            ? " هي أداة محاكاة افتراضية مدعومة بالذكاء الاصطناعي وتقنية الواقع المعزز، تمكّن المستخدمين من تجربة ارتداء التشوكر رقمياً في الوقت الفعلي. ترسم هذه التقنية خريطة لمنطقة العنق وعظمة الترقوة لتثبيت كل تشوكر بشكل طبيعي، وتحاكي شكل المادة وانسيابها بدقة."
            : "Chokers VTO is an AI and AR-powered virtual try-on tool that enables users to digitally try on chokers in real time. It maps the neck and collarbone area to position each choker naturally and simulate material fit and form with precision.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "تختلف تصميمات التشوكر بشكل كبير، مما يجعل من الصعب تصورها عند التسوق عبر الإنترنت. تساعد هذه الأداة المستخدمين على تجربة الأنماط فوراً، مما يعزز الثقة في الشراء، ويقلل من الإرجاع، ويزيد من فرص الاكتشاف."
            : "Chokers vary widely in design, making it hard to visualize them online. This tool helps users try styles instantly, increasing purchase confidence, reducing returns, and enhancing discovery.", //
        }}
        // videoSrc="/videos/neck-chokers.mp4"
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خريطة العنق في الوقت الفعلي"
              : "Real-Time Neck Mapping",
            description: isRTL
              ? "يعتمد الذكاء الاصطناعي المتقدم على التقاط تفاصيل العنق وعظمة الترقوة لضمان تثبيت دقيق للتشوكر."
              : "Advanced AI captures neck and collarbone contours for precise choker placement.",
          },
          {
            title: isRTL
              ? "معايرة لون البشرة والإضاءة"
              : "Skin Tone & Lighting Calibration",
            description: isRTL
              ? "يظهر التشوكر بدقة عبر جميع درجات البشرة وفي مختلف ظروف الإضاءة."
              : "Chokers appear accurately across different complexions and environments.",
          },
          {
            title: isRTL
              ? "مقارنة الأنماط جنباً إلى جنب"
              : "Side-by-Side Style Comparison",
            description: isRTL
              ? "يمكن للمستخدمين مقارنة أنماط التشوكر المختلفة دفعة واحدة."
              : "Users can compare different choker styles all at once",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "محاكاة ذكية للملمس" : "Texture-Aware Simulation",
            description: isRTL
              ? "تحاكي أنواع الأقمشة المختلفة للحصول على مظهر واقعي تمامًا."
              : "Simulates fabric types for true-to-life results.",
          },
          {
            title: isRTL
              ? "توافق مع مدخلات متعددة"
              : "Multi-Input Compatibility",
            description: isRTL
              ? "إمكانية التجربة من خلال الكاميرا الحية، تحميل صورة أو فيديو قصير."
              : "Try-on via live camera, uploaded image, or preset digital models.",
          },
          {
            title: isRTL ? "الحفظ والمشاركة" : "Save & Share",
            description: isRTL
              ? "يمكن للمستخدمين حفظ مظهرهم المعزز أو مشاركته فورًا."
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
            ? "مصممة لعلامات المجوهرات التجارية، ومنصات التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، والمؤثرين في مجال الموضة الراغبين في عرض الإكسسوارات بشكل افتراضي."
            : "Designed for jewelry brands, e-commerce platforms, online retailers, and fashion influencers looking to showcase accessories virtually." //
        }
        techName={isRTL ? "العقود الضيقة" : "Chokers"}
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

export default ChokersPageClient;
