"use client";

import {
  Fingerprint,
  MousePointerClick,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface SmartMirrorFaceGlamClientProps {
  dict: any;
  locale: string;
}

const SmartMirrorFaceGlamClient = ({
  dict,
  locale,
}: SmartMirrorFaceGlamClientProps) => {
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

      {/* Hero Section */}
      <SuiteHero
        isSuite={false}
        suiteName={isRTL ? " وجه المرآة الذكية" : "Face Glam"}
        tagText={isRTL ? "جناح" : "Smart Mirror"}

        title={
          isRTL
            ? "أعد تعريف طريقة اكتشاف العملاء لمكياج الوجه المثالي."
            : "Redefine How Shoppers Discover Their Perfect Face Makeup" //
        }
        description={
          isRTL
            ? "رحلة جمال مدعومة بالواقع المعزز حيث يمكن للعملاء تجربة كريم الأساس، خافي العيوب، أحمر الخدود، الكونتور، والهايلايتر في الوقت الفعلي مع تصفح صوتي وتطبيق واقع معزز فائق الدقة."
            : "AR-powered beauty journey where customers can try on foundation, concealer, blush, contour, bronzer, and highlighter in real-time. With voice-activated navigation and ultra-precise AR application" //
        }
        video="/videos/smart-mirror-face.mp4"
        dict={dict}
        locale={locale}
      />

      {/* Overview Section */}
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على المرآة الذكية لجمال الوجه"
            : "Overview Of The Smart Mirror Face Glam" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي المرآة الذكية لجمال الوجه ؟"
            : "What Is Smart Mirror Face Glam?", //
          content: isRTL
            ? "مرآة ذكية متطورة تتيح للعملاء استكشاف إطلالات مكياج الوجه بدقة غير مسبوقة. باستخدام تقنية الذكاء الاصطناعي لرسم ملامح الوجه، يتم تحديد شكل الوجه والكونتور، ثم تطبيق المكياج رقمياً للحصول على نتائج طبيعية وواقعية. يمكن للعملاء ببساطة إصدار أوامر صوتية لرؤية التحولات الفورية."
            : "An advanced smart mirror designed to let shoppers explore face makeup looks with unmatched precision. Using AI-driven skin mapping, it detects face shape, and contours, then applies makeup digitally for natural, real-life results. Shoppers can simply say commands to see instant transformations.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why Does It Matter?", //
          content: isRTL
            ? "اختيار درجة ولون المكياج المناسبة للوجه يمثل أحد أكبر التحديات أثناء بيع مستحضرات التجميل. كثير من العملاء يقلقون بشأن عدم التوافق، النظافة، وإهدار المال. تقدم مرآة الوجه الذكية حلولاً آمنة وصحية، مع تجربة شخصية بالكامل باستخدام الصوت، مما يمنح العملاء الثقة ويعزز مصداقية العلامة التجارية."
            : "Finding the right face makeup shade and finish is one of the biggest challenges in beauty retail. Shoppers worry about mismatches, hygiene, and wasted money. Smart Mirror Face Glam solves these issues with voice-powered, hygienic, and ultra-personalized previews, giving customers confidence while enhancing brand trust.", //
        }}
        dict={dict}
        locale={locale}
      />

      {/* Features Section */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تغيير الدرجات عبر الأوامر الصوتية"
              : "Elevate Shopping Experience", //
            description: isRTL
              ? "يمكن للمتسوقين استكشاف الظلال والتشطيبات والمنتجات ببساطة عن طريق التحدث بالأوامر"
              : "استكشاف درجات وألوان المكياج والمنتجات بمجرد إصدار أوامر صوتية بسيطة.", //
          },
          {
            title: isRTL ? "تخصيص المظهر النهائي" : "Finish Customization", //
            description: isRTL
              ? "معاينة لمسات مختلفة مثل المات، اللامع، ومواقع البلاشر أو الكونتور المختلفة."
              : "Preview different finishes like matte, satin and different blush or contour placements", //
          },
          {
            title: isRTL ? "مقارنة قبل وبعد" : "Side-by-Side Comparisons", //
            description: isRTL
              ? "مقارنة فورية لإطلالات الوجه الكاملة قبل اتخاذ القرار النهائي."
              : "Instantly compare before and after full-face looks for easier decisions", //
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "مجموعة مكياج الوجه الكاملة"
              : "Complete Face Product Suite", //
            description: isRTL
              ? "تجربة كريم الأساس، الكونسيلر، الكونتور، البلاشر، البرونزر، والهايلايتر في مكان واحد."
              : "Foundation, concealer, contour, blush, bronzer, and highlighter, try them all in one place", //
          },
          {
            title: isRTL
              ? "أنماط متعددة"
              : "Multiple Styles & Finishes", //
            description: isRTL
              ? "من المظاهر الطبيعية الدقيقة إلى المظاهر الجريئة الدرامية، عاين تنوعاً لا نهائياً فوراً"
              : "From subtle nude looks to dramatic bold ones, instantly preview endless variations", //
          },
          {
            title: isRTL ? "حفظ ومشاركة الإطلالات" : "Save & Share", //
            description: isRTL
              ? "إمكانية التقاط، تنزيل، أو مشاركة التحولات المفضلة للوجه عبر وسائل التواصل أو مع الأصدقاء."
              : "Users can save their augmented look or share it instantly", //
          },
        ]}
        image="/images/smart-mirror/face-glam-features.png"
        dict={dict}
        locale={locale}
      />

      {/* Benefits Section */}
      <TechBenefits
        image="/images/face.png"
        dict={dict}
        locale={locale}
        title={isRTL ? "لماذا يعمل لعلامتك التجارية؟" : "Benefits"}
        Data={[
          {
            title: isRTL ? "ارتقاء بتجربة التسوق" : "Elevate Shopping Experience",
            desc: isRTL
              ? "تحويل أقسام الجمال إلى مراكز استكشاف مستقبلية بدون لمس المنتجات."
              : "Transforms beauty counters into futuristic, hands-free exploration hubs.",
            icon: Fingerprint,
          },
          {
            title: isRTL ? "تقليل المرتجعات" : "Reduce Return Rates",
            desc: isRTL
              ? "اختيار الدرجة المناسبة قبل الشراء يقلل من الأخطاء ويحد من عدم الرضا."
              : "Shoppers choose the right shade and finish before buying, minimizing mismatches.",
            icon: TrendingUp,
          },
          {
            title: isRTL ? "تعزيز اكتشاف المنتجات" : "Increase Conversions",
            desc: isRTL
              ? "تشجيع العملاء على تجربة منتجات التي قد يتجنبونها في المتجر."
              : "When shoppers find their perfect match with confidence, sales rise.",
            icon: ShieldCheck,
          },
          {
            title: isRTL ? "صحية ومستدامة" : "Hygienic & Sustainable",
            desc: isRTL
              ? "إلغاء الحاجة إلى عينات فعلية وتقليل هدر المنتجات من خلال تجربة رقمية بالكامل."
              : "Eliminates the need for testers and reduces product waste through fully digital previews.",
            icon: MousePointerClick,
          },
        ]}
      />

      {/* CTA Section */}
      <TechCTA
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        description={
          isRTL
            ? "مصممة خصيصًا لعلامات مستحضرات التجميل، المتاجر الإلكترونية، خبراء المكياج، والمؤثرين في عالم الجمال الذين يسعون لتقديم منتجات الوجه افتراضياً بطريقة مبتكرة وجذابة."
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase face products virtually in a creative and engaging way" //
        }
        techName={isRTL ? "المرآة الذكية لجمال الوجه" : "Smart Mirror Face Glam"}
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

export default SmartMirrorFaceGlamClient;
