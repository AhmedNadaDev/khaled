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

interface LipShadePageClientProps {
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

const LipShadePageClient = ({ dict, locale }: LipShadePageClientProps) => {
  const isRTL = locale === "ar";

  return (
    <div
      className={`bg-nova-dark text-nova-text-light min-h-screen ${isRTL ? "rtl" : "ltr"}`}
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
        suiteName={isRTL ? "تلوين الشفاه" : "Lip Shade"}
        tagText={isRTL ? "تجربه الافتراضية" : "VTO"}
        title={
          dict.lipShade?.hero?.title ||
          (isRTL
            ? "دع العملاء يجربون درجات ألوان الشفاه فوراً باستخدام التجربة الافتراضية المدعومة بالذكاء الاصطناعي"
            : "Let Customers Try Lip Shades Instantly With AI-Powered VTO")
        }
        description={
          dict.lipShade?.hero?.description ||
          (isRTL
            ? "قدم تجارب واقعية للغاية لتجربة ألوان الشفاه عبر الويب والجوال، بلا عينات. بلا فوضى. مجرد جمال رقمي سلس."
            : "Deliver hyper-realistic Lip Color Try-on experiences across web and mobile, No samples. No mess. Just seamless digital beauty.")
        }
         video="/videos/lip-contour.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <LipShadeOverviewSection
        whatItIs={{
          content: isRTL
            ? "تُعد تجربة أحمر الشفاه الافتراضية (Lip Shade VTO) أداة تجميل متطورة مدعومة بالذكاء الاصطناعي والواقع المعزز، حيث تقوم بتطبيق لون الشفاه رقميًا بدقة فائقة. تعمل الأداة على تحديد شكل الشفاه لتطبيق وتعديل الظلال والملمس، مما يمنحك معاينة واقعية للغاية."
            : "Lip Shade VTO is a virtual beauty tool powered by advanced AI and AR that digitally applies lip color to the user’s lips with remarkable accuracy. It detects lip shape to apply and adjust shades and textures delivering a true-to-life preview.",
        }}
        whyItMatters={{
          content: isRTL
            ? "في تجارة مستحضرات التجميل الرقمية، تُعتبر مطابقة الدرجات اللونية من أكبر العوائق أمام إتمام الشراء. تساعد هذه الأداة في التغلب على ذلك من خلال السماح للمستخدمين بتجربة ألوان مختلفة فورًا، مما يعزز الثقة والرضا ويزيد من احتمالية الشراء."
            : "In digital beauty commerce, shade matching is one of the biggest barriers to conversion. Lip Shade VTO helps overcome that by letting users preview different Colors instantly, improving confidence, satisfaction, and add-to-cart behavior.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع الشفاه وتطبيق اللون في الوقت الفعلي"
              : "Real-Time Lip Tracking & Color Mapping",
            description: isRTL
              ? "يقوم الذكاء الاصطناعي بالتعرف على شكل الشفاه وتطبيق اللون في الوقت الفعلي، سواء عبر الكاميرا أو من خلال رفع الوسائط."
              : "AI detects lip shape and applies shade in real time across camera or media upload.",
          },
          {
            title: isRTL
              ? "قوام مختلفة"
              : "Different Textures",
            description: isRTL
              ? "يمكن للعملاء الاختيار من بين مجموعة واسعة من التشطيبات بما في ذلك المطفي، اللامع، اللامع، الساتان، والمعدني."
              : "Customers can choose from a wide variety of finishes including Matte, Gloss, Shimmer, Satin, and Metallic.",
          },
          {
            title: isRTL ? "خيارات إدخال متعددة" : "Works Across All Skin Tones & Lighting Conditions",
            description: isRTL
              ? "يتم ضبط اكتشاف لون البشرة ليتناسب مع كل بشرة وجهاز."
              : "Skin tone detection adjusts the display for every complexion and device.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "كشف حدود الشفاه بدقة فائقة"
              : "Ultra-Precise Lip Boundary Detection",
            description: isRTL
              ? "يضمن تطبيقاً نظيفاً وواقعياً بغض النظر عن شكل الشفاه أو حركتها."
              : "Ensures clean, realistic application regardless of lip shape or movement.",
          },
          {
            title: isRTL
              ? "دعم إدخال متعدد"
              : "Multi-Input Support",
            description: isRTL
              ? "متوافق مع الكاميرا الحية، رفع الصور، أو تراكبات النماذج"
              : "Compatible with live camera, Image upload, or Model overlays",
          },
          {
            title: isRTL ? "عرض مقارنة متعدد الألوان" : "Multi-Shade Comparison View",
            description: isRTL
              ? "يمكن للمستخدمين مقارنة الدرجات والقوام جنبًا إلى جنب لاتخاذ قرارات أفضل."
              : "Users can compare shades and textures side-by-side to make better decisions.",
          },
        ]}
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />

      <TechBenefits image="/images/face.png" dict={dict} locale={locale} />
      <TechCTA
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who is this technology built for?"
        }
        description={
          isRTL
            ? "مصممة خصيصاً لعلامات مستحضرات التجميل، والمتاجر الإلكترونية، وتجار التجزئة للجمال عبر الإنترنت، وخبراء المكياج، والمؤثرين في مجال الجمال الذين يتطلعون لعرض منتجات نفخ الشفاه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase lip plump products virtually in a creative and engaging way"
        }
        techName={dict.lipShade.techName}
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

export default LipShadePageClient;
