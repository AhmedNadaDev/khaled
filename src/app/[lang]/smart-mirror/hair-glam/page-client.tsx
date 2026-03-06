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

interface SmartMirrorHairGlamClientProps {
  dict: any;
  locale: string;
}

const SmartMirrorHairGlamClient = ({
  dict,
  locale,
}: SmartMirrorHairGlamClientProps) => {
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
        suiteName={isRTL ? "جناح شعر المرآة الذكية" : "Hair Glam"}
        tagText={isRTL ? "جناح" : "Smart Mirror"}
        title={
          isRTL
            ? "أعد ابتكار تجربة اكتشاف لون الشعر المثالي لعملائك"
            : "Reinvent How Shoppers Discover Their Perfect Hair Color" //
        }
        description={
          isRTL
            ? "تجربة غامرة مدعومة بالواقع المعزز تمكن العملاء من تجربة ألوان شعر جريئة أو نابضة بالحياة مباشرة. مع التنقل بالأوامر الصوتية وتحليل الشعر المدعوم بالذكاء الاصطناعي، يمكن للمستخدمين معاينة الألوان بدقة واقعية تحاكي الحقيقة."
            : "An immersive AR-powered experience where customers can instantly try on bold or vibrant hair colors in real time. With voice-activated navigation and AI-driven hair mapping, users can preview shades with lifelike precision" //
        }
        video="/videos/smart-mirror-hair.mp4"
        dict={dict}
        locale={locale}
      />

      {/* Overview Section */}
      <LipShadeOverviewSection
        title={
          isRTL
            ? "لمحة عن المرآة الذكية لجمال الشعر"
            : "Overview Of The Smart Mirror Hair Glam" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي المرآة الذكية لجمال الشعر؟"
            : "What Is Smart Mirror Hair Glam?", //
          content: isRTL
            ? "حل متطور يتيح للعملاء استكشاف وتحويل لون شعرهم افتراضياً بطريقة واقعية ومبسطة. يستخدم النظام تقنيات الذكاء الاصطناعي للكشف عن خصلة الشعر وتحليل إطار الوجه، لتحديد ملمس الشعر وطوله وانسيابه، ثم يطبق الألوان بسلاسة للحصول على نتائج فائقة الواقعية. يمكن للعملاء التنقل بين الألوان بسهولة بدون لمس الشاشة باستخدام الأوامر الصوتية"
            : "An advanced smart mirror solution designed to let shoppers explore and transform their hair color virtually. Using AI-powered strand detection and face-framing analysis, the system maps hair texture, length, and flow, then applies shades seamlessly for hyper-realistic results. Customers can switch between shades hands-free with simple voice commands.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why Does It Matter?", //
          content: isRTL
            ? "اختيار لون الشعر المثالي يعد من أكثر تحديات التسوق صعوبة، حيث يخشى العملاء من الضرر، تغير اللون، أو الندم بعد التجربة. العينات التقليدية لا تعكس النتائج الواقعية على أنواع الشعر المختلفة. تقدم مرآة الشعر الذكية حلًا تفاعلياً، خالياً من اللمس، مع معاينات دقيقة وفورية، تمنح الثقة وتوفر الوقت وتعزز ثقة العملاء بالعلامة التجارية."
            : "Choosing the right hair color is often stressful, customers worry about damage, fading, or regret. Traditional testers and swatches can't show real results on individual hair types. Smart Mirror Hair Glam solves these challenges by delivering contact-free, ultra-personalized previews, boosting confidence, saving time, and enhancing brand trust.", //
        }}
        dict={dict}
        locale={locale}
      />

      {/* Features Section */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تغيير الألوان بالأوامر الصوتية"
              : "Voice Command Color Switching", //
            description: isRTL
              ? "استكشف التحولات اللونية بسهولة بمجرد إصدار الأوامر الصوتية."
              : "Explore shades transformations simply by speaking commands", //
          },
          {
            title: isRTL ? "مكتبة ألوان واسعة" : "Expansive Shade Library", //
            description: isRTL
              ? "تبديل فوري بين درجات البني الطبيعي، الأشقر، الأحمر الجريء، ألوان الموضة، والصيحات الموسمية."
              : "Switch instantly between natural browns and blondes to bold reds, fashion tones, and seasonal trends", //
          },
          {
            title: isRTL
              ? "تحليل الشعر بالذكاء الاصطناعي"
              : "AI-Driven Hair Mapping", //
            description: isRTL
              ? "يتعرف على حركة الشعر لضمان تطبيق الألوان بدقة فائقة وواقعية."
              : "Recognizes hair movement for ultra-realistic color application", //
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "إمكانية المقارنة" : "Side-by-Side Comparisons", //
            description: isRTL
              ? "إختبر ألواناً أو أنماطاً متعددة لمساعدة العملاء على اتخاذ القرار بسرعة."
              : "Test multiple colors or styles for faster decision-making", //
          },
          {
            title: isRTL ? "حفظ ومشاركة الإطلالات" : "Omnichannel Access", //
            description: isRTL
              ? "يمكن للمستخدمين تسجيل التحولات، تنزيلها، أو مشاركتها مع الأصدقاء أو المصممين."
              : "Works seamlessly across ipads in stores and online AR try-on", //
          },
        ]}
        image="/images/smart-mirror/hair-glam-features.png"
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
            title: isRTL ? "تحويل تجربة التسوق" : "Transform Shopping Experience",
            desc: isRTL
              ? "تحويل أقسام التجميل إلى مناطق استكشاف تفاعلية مستوحاة من المستقبل لألوان الشعر."
              : "Turns beauty counters into engaging, futuristic hair color exploration zones.",
            icon: Fingerprint,
          },
          {
            title: isRTL ? "تقليل الندم والعائدات" : "Reduce Return Rates",
            desc: isRTL
              ? "يتيح للعملاء معاينة اللون قبل الالتزام، مما يقلل من عدم الرضا."
              : "Accurate previews help set proper expectations and reduce post-purchase disappointment",
            icon: TrendingUp,
          },
          {
            title: isRTL ? "تشجيع الاكتشاف" : "Increase Conversions",
            desc: isRTL
              ? "يشجع العملاء على تجربة ألوان جديدة أو جريئة ربما كانوا سيتجنبونها في المتجر."
              : "When customers find their perfect match, purchases happen faster.",
            icon: ShieldCheck,
          },
          {
            title: isRTL ? "صحية ومستدامة" : "Hygienic & Sustainable",
            desc: isRTL
              ? "لا صبغات، لا عينات، تجربة رقمية بالكامل، خالية من الهدر وآمنة."
              : "No dyes, no swatches, purely digital, waste-free, and safe way to preview hair transformation.",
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
            ? "العلامات التجارية لمستحضرات العناية بالشعر والجمال، منصات التجارة الإلكترونية، متاجر التجميل عبر الإنترنت، الصالونات، مصففي الشعر، والمؤثرين في عالم الجمال الذين يسعون لعرض ألوان الشعر بطريقة مبتكرة وتفاعلية."
            : "Ideal for haircare and beauty brands, e-commerce platforms, online beauty retailers, salons, hairstylists, and beauty influencers seeking to showcase hair colors virtually in a creative and interactive way" //
        }
        techName={isRTL ? "المرآة الذكية لجمال الشعر" : "Smart Mirror Hair Glam"}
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

export default SmartMirrorHairGlamClient;
