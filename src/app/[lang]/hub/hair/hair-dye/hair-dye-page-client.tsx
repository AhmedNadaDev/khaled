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

interface HairDyePageClientProps {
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

const HairDyePageClient = ({ dict, locale }: HairDyePageClientProps) => {
  const isRTL = locale === "ar";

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
        suiteName={isRTL ? "صبغة الشعر" : "Hair Dye"} //
        title={
          isRTL
            ? "أعد تخيل كيفية استكشاف العملاء للون الشعر"
            : "Reimagine How Customers Explore Hair Color" //
        }
        description={
          isRTL
            ? "قدم تجربة ذكية وتفاعلية تتيح للمستخدمين تجربة درجات صبغة شعر طبيعية أو جريئة، على الفور"
            : "Deliver a smart, interactive experience that lets users try natural or bold hair dye shades, instantly" //
        }
        video="/videos/hair-hairdye.mp4"
        image="/images/img-container.jpg"
        showMedia 
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة صبغة الشعر الافتراضية"
            : "Overview Of The Hair Dye VTO" //
        }
        whatItIs={{
          title: isRTL ? "ما هي تجربة صبغة الشعر؟" : "What Is Hair Dye VTO?", //
          content: isRTL
            ? "تستخدم تجربة صبغة الشعر الافتراضية الذكاء الاصطناعي للكشف عن أقسام الشعر بدقة وتطبق محاكاة ألوان ثلاثية الأبعاد واقعية عبر الكاميرا المباشرة، أو الصورة المحملة، أو الفيديو."
            : "Hair Dye VTO uses AI to detect hair sections with precision and applies realistic 3D color simulations through live camera, uploaded photo, or video.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هو مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "اختيار لون الشعر هو أمر بصري للغاية، وغالباً ما يكون عاطفياً. تزيل هذه التجربة عدم اليقين، وتساعد المستخدمين على رؤية النتيجة قبل الالتزام، مما يعزز الثقة والاطمئنان."
            : "Choosing hair color is highly visual, and often emotional. This try-on eliminates uncertainty, helping users see the result before they commit, boosting trust and confidence.", //
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL ? "تقسيم ذكي للشعر" : "Smart Hair Segmentation", //
            description: isRTL
              ? "يحدد الذكاء الاصطناعي بدقة ملامح الشعر ومنطقة فروة الرأس لوضع اللون بشكل مثالي"
              : "AI accurately maps hair contours and scalp area for perfect color placement", //
          },
          {
            title: isRTL
              ? "يتكيف مع جميع ألوان البشرة وأنواع الشعر"
              : "Adapts to All Skin Tones and Hair Types", //
            description: isRTL
              ? "يقدم نتائج فورية ومخصصة لكل مستخدم، دون الحاجة لتعديل يدوي."
              : "Delivers instant, tailored results for every user, no manual editing required.", //
          },
          {
            title: isRTL ? "مقارنة فورية للألوان" : "Instant Color Comparison", //
            description: isRTL
              ? "التبديل بين الدرجات بسلاسة لمقارنة النتائج"
              : "Switch between shades seamlessly to compare results", //
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة ثلاثية الأبعاد في الوقت الفعلي"
              : "Real-Time 3D Simulation", //
            description: isRTL
              ? "يحاكي اللمعان، والعمق، وانعكاس اللون بدقة عالية"
              : "Simulates gloss, depth, and color reflection in high fidelity", //
          },
          {
            title: isRTL ? "خيارات إدخال متعددة" : "Multiple Input Options", //
            description: isRTL
              ? "يدعم الكاميرا المباشرة، الصور المحملة، أو الفيديو."
              : "Supports live camera, uploaded images, or video.", //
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

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        description={
          isRTL
            ? "مصممة لعلامات العناية بالشعر، والصالونات، ومتاجر التجارة الإلكترونية، ومؤثرين الجمال الذين يتطلعون للسماح للعملاء بتجربة ألوان شعر مختلفة افتراضياً قبل الالتزام"
            : "Designed for haircare brands, salons, e-commerce stores, and beauty influencers looking to let customers virtually try different hair colors before committing" //
        }
        techName={isRTL ? "صبغة الشعر" : "Hair Dye"}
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

export default HairDyePageClient;
