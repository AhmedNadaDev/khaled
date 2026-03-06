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

interface ScarvesPageClientProps {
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

const ScarvesPageClient = ({ dict, locale }: ScarvesPageClientProps) => {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: isRTL ? "زيادة وقت التفاعل" : "Boosts Engagement Time",
      desc: isRTL
        ? "يقضي العملاء وقتًا أطول في التفاعل بفضل التجارب الشخصية والممتعة."
        : "Customers interact longer thanks to personalized, playful try-on experiences.",
    },
    {
      title: isRTL ? "تقليل معدلات الإرجاع" : "Reduces Return Rates",
      desc: isRTL
        ? "عندما يرى العملاء الملاءمة واللون والانسياب بدقة، فإنهم يشترون بثقة أكبر ويُرجعون أقل."
        : "When customers can see fit, color, and drape, they buy more confidently and return less.",
    },
    {
      title: isRTL ? "تحسين اكتشاف المنتجات" : "Improves Product Discovery",
      desc: isRTL
        ? "يشجع العملاء على استكشاف أنماط وخامات ومجموعات موسمية جديدة."
        : "Encourages customers to explore new styles, materials, and seasonal collections.",
    },
    {
      title: isRTL ? "تقديم ملاءمة شخصية" : "Delivers Personalized Fit",
      desc: isRTL
        ? "يتكيف عرض الوشاح مع نسب جسم المستخدم."
        : "Adapts scarf rendering based on the user’s body proportions and complexion.",
    },
    {
      title: isRTL ? "زيادة المشتريات" : "Drives More Purchases",
      desc: isRTL
        ? "رؤية الأوشحة في سياق تنسيقي يعزز من معدل الإضافة إلى السلة وإتمام الشراء."
        : "Seeing scarves styled in context leads to higher add-to-cart and checkout rates.",
    },
    {
      title: isRTL
        ? "متوافق تماماً مع جميع الأجهزة"
        : "Fully Responsive & Device-Friendly",
      desc: isRTL
        ? "مصمم للعمل بشكل مثالي على الهواتف المحمولة، الأجهزة اللوحية، والشاشات الذكية في المتاجر."
        : "Optimized for mobile, desktop, tablet, and smart in-store screens.",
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
        suiteName={isRTL ? "الأوشحة" : "Scarves"} //
        tagText={isRTL ? "تجربة الافتراضية" : "VTO"}
        title={
          isRTL
            ? "تجربة أوشحة أنيقة وسهلة دون الحاجة إلى عينات فعلية"
            : "Let Customers Try On Scarves Instantly With Real-Time AI-Powered Virtual Try-On" //
        }
        description={
          isRTL
            ? "قدم لعملائك تجربة أوشحة أنيقة وسهلة. لا مزيد من الحيرة، لا مزيد من المرتجعات. فقط تجربة أزياء رقمية واقعية ترتقي بتجربة التسوق عبر الإنترنت."
            : "Deliver elegant, effortless scarf try-on experiences to your customers. No uncertainty. No returns. Just hyper-realistic, digital fashion that elevates online shopping." //
        }
        video="/videos/scarves-vto.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الأوشحة الافتراضية"
            : "Overview Of Scarves VTO" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي تجربة الأوشحة الافتراضية؟"
            : "What Is Scarves VTO?", //
          content: isRTL
            ? " هى محاكاة افتراضية مدعومة بالذكاء الاصطناعي وتقنية الواقع المعزز، تتيح للمستخدمين تجربة أنماط مختلفة من الأوشحة في الوقت الفعلي. تكتشف التقنية ملامح الرقبة وأعلى الصدر لمحاكاة وضع الوشاح، وانسداله، وانسيابية القماش بدقة وواقعية مذهلة."
            : "Scarves VTO is a virtual try-on solution powered by advanced AI and AR that lets users instantly try different neck scarf styles. It detects neck and upper chest contours to simulate scarf placement, draping, and fabric flow with stunning realism.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "شراء الأوشحة عبر الإنترنت قد يكون محيراً، حيث يصعب على العملاء تخيل كيف يبدو الشكل عند ارتدائه. تعمل هذه الأداة على حل هذه المشكلة من خلال تقديم معاينات ديناميكية، وبناء الثقة، وتقليل التردد، وتعزيز قرار الشراء"
            : "Buying scarves online can be challenging as customers can't judge how a style looks when worn. This tool solves that by offering dynamic previews, building confidence, reducing hesitation, and encouraging conversion.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خريطة الرقبة والكتف في الوقت الفعلي"
              : "Real-Time Neck & Shoulder Mapping",
            description: isRTL
              ? "يكتشف الذكاء الاصطناعي خط الرقبة والكتفين لضمان وضع طبيعي وواقعي للوشاح."
              : "AI detects the user's neckline and shoulders for natural, lifelike scarf placement.",
          },
          {
            title: isRTL ? "دقة الألوان والنقشات" : "Color & Print Accuracy",
            description: isRTL
              ? "يعرض النقشات الزاهية والألوان الموحدة والتدرجات اللونية بشكل واقعي، مع التكيف مع الإضاءة ولون البشرة."
              : "Vibrant prints, solids, and gradients are displayed true-to-life and adapt to lighting and skin tone",
          },
          {
            title: isRTL ? "خيارات إدخال متعددة" : "Multiple Input Options",
            description: isRTL
              ? "تعمل تجربة المحاكاة من خلال الكاميرا الحية، أو تحميل الصور، أو نموذج رقمي معد مسبقًا."
              : "Works with live camera feed, uploaded photos, or short videos",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة القماش والانسياب"
              : "Fabric & Drape Simulation",
            description: isRTL
              ? "يعرض نسيج القماش وحركته بدقة للمواد مثل الحرير، الساتان، أو الصوف."
              : "Accurately represents texture and movement of materials like silk, satin, or wool.",
          },
          {
            title: isRTL ? "مقارنة الأنماط" : "Style Comparison",
            description: isRTL
              ? "يمكن للمستخدمين التبديل بين أنواع مختلفة من الأوشحة ومقارنتها بسهولة."
              : "Users can toggle between multiple scarf types and compare between them.",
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
            ? "تم تصميمها للعلامات التجارية في مجال الموضة، ومتاجر التجارة الإلكترونية، وتجار التجزئة عبر الإنترنت، والمؤثرين في مجال الأزياء الذين يرغبون في عرض الأوشحة افتراضياً."
            : "Designed for Fashion brands, e-commerce platforms, online retailers, and fashion influencers looking to showcase scarves virtually." //
        }
        techName={isRTL ? "الأوشحة" : "Scarves"}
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

export default ScarvesPageClient;
