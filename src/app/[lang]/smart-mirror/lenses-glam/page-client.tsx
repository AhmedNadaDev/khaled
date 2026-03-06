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

interface SmartMirrorLensesGlamClientProps {
  dict: any;
  locale: string;
}

const SmartMirrorLensesGlamClient = ({
  dict,
  locale,
}: SmartMirrorLensesGlamClientProps) => {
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
        suiteName={
          isRTL ? "المرآة الذكية لجمال العدسات" : "Lenses Glam"
        }
        tagText={isRTL ? "جناح" : "Smart Mirror"}
        title={
          isRTL
            ? "بدل ألوان عدساتك فوراً، بدون لمس"
            : "Switch Your Lens Colors Instantly Hands-Free" //
        }
        description={
          isRTL
            ? "اسمح لعملائك باستكشاف ومقارنة ألوان عدسات مختلفة في الوقت الفعلي. مع خرائط العين بالذكاء الاصطناعي والأوامر الصوتية لمعاينة فورية لكيفية تحويل كل درجة لمظهرهم."
            : "Let your customers explore and compare different lens colors in real time. With AI eye-mapping and voice command to instantly preview how each shade transforms their look" //
        }
        video="/videos/smart-mirror-lenses.mp4"
        dict={dict}
        locale={locale}
      />

      {/* Overview Section */}
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة على المرآة الذكية لجمال العدسات"
            : "Overview Of The Smart Mirror Lenses Glam" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هي المرآة الذكية لجمال العدسات ؟"
            : "What Is Smart Mirror Lenses Glam?", //
          content: isRTL
            ? "مرآة ذكية متطور تتيح للعملاء معاينة مجموعة واسعة من ألوان وأنماط العدسات اللاصقة بدقة تحاكي الواقع. باستخدام الواقع المعزز والذكاء الاصطناعى، تُطبق العدسات على العين بسلاسة، متكيفة مع الإضاءة، ونمط القزحية، وحركة العين بشكل طبيعي وواقعي."
            : "A next-generation smart mirror solution that lets customers preview a wide range of contact lens colors and styles with true-to-life accuracy. Using advanced AR overlays, lenses are applied seamlessly to the eyes, adapting naturally to lighting, iris patterns and movement.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why Does It Matter?", //
          content: isRTL
            ? "الكتالوجات التقليدية لا تعكس الشكل الفعلي للعدسة على العين، لكن مع هذه المرآة الذكية، يمكن للعملاء تجربة العدسات بدون لمس، مقارنة الألوان جنبًا إلى جنب، واختيار اللون المثالي بثقة كاملة، دون الحاجة لاستخدام العينات الفعلية أو لمس الشاشة."
            : "Traditional catalogs don't show how a lens will look on your eyes. With Smart Mirror Lenses Glam, customers can experiment hands-free, compare shades side-by-side, and confidently choose their perfect match, all without touching a screen or wearing sample lenses", //
        }}
        dict={dict}
        locale={locale}
      />

      {/* Features Section */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "الكشف عن العين بالذكاء الاصطناعي"
              : "AI-Powered Eye Detection", //
            description: isRTL
              ? "يحدد النظام القزحية والبؤبؤ بدقة لضمان وضع العدسات بشكل طبيعي وواقعي على العين."
              : "Advanced AI precisely maps the iris and pupil, ensuring lenses sit naturally on the eye with seamless, lifelike accuracy", //
          },
          {
            title: isRTL ? "التنقل بالأوامر الصوتية" : "Voice-Control Switching", //
            description: isRTL
              ? "يتيح التنقل بدون استخدام اليدين للمستخدمين التبديل بين الألوان والأنماط المختلفة فوراً بأوامر صوتية بسيطة"
              : "Hands-free navigation lets users switch between different colors and styles instantly with simple voice commands", //
          },
          {
            title: isRTL ? "مكتبة ألوان واسعة" : "Wide Color Library", //
            description: isRTL
              ? "من الدرجات الطبيعية الهادئة إلى الألوان الجريئة، يمكن للمستخدمين استكشاف جميع الخيارات مباشرة وباللحظة."
              : "From subtle natural tones to bold shades, users can explore a full spectrum of lens options in real time", //
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "معاينة واقعية بالكامل" : "True-to-Life Visualization", //
            description: isRTL
              ? "تتكيف الألوان مع نمط قزحية كل مستخدم، شكل العين، وظروف الإضاءة للحصول على عرض واقعي للنتيجة النهائية."
              : "Colors adapt intelligently to each user's unique iris patterns, eye shape, and lighting conditions, delivering a realistic preview of the final look", //
          },
          {
            title: isRTL ? "المقارنات الجانبية" : "Side-by-Side Comparisons", //
            description: isRTL
              ? "مقارنة قبل وبعد بشكل مباشر لتسهيل اتخاذ القرار بسرعة وثقة."
              : "Easily compare before and after side by side, helping customers make quicker and more confident decisions", //
          },
        ]}
        image="/images/smart-mirror/lenses-glam-features.png"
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
            title: isRTL ? "تشجيع الاكتشاف" : "Drives Exploration",
            desc: isRTL
              ? "يشجع العملاء على تجربة ألوان جريئة أو صيحات عدسات لم يكن ليجربوها عادة،."
              : "Shoppers are ecouraged to step outside their comfort zone by testing shades they might not normally consider",
            icon: Fingerprint,
          },
          {
            title: isRTL ? "تقليل المرتجعات" : "Reduce Return Rates",
            desc: isRTL
              ? "المعاينة الواقعية تقلل الفجوة بين التوقع والواقع، مما يقلل من المرتجعات المكلفة ويزيد رضا العملاء."
              : "Realistic and accurate visualization minmizes mismatches between expectation and reality",
            icon: TrendingUp,
          },
          {
            title: isRTL ? "زيادة التحويلات" : "Increase conversions",
            desc: isRTL
              ? "عندما يشعر العملاء بالاطمئنان تجاه شكل المنتج، يزداد معدل الشراء بثقة وسرعة أعلى."
              : "When customers feel secure about how a product will look, they buy faster and with more confidence.",
            icon: ShieldCheck,
          },
          {
            title: isRTL ? "آمنة وصحية" : "Safe and Hygienic",
            desc: isRTL
              ? "التجربة الرقمية تقضي على الحاجة للعينات الفعلية أو العدسات في المتاجر."
              : "Digital try-on eliminates the need for phusical testers or in store lens samples, offering a safer experience.",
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
            ? "مصممة للعلامات التجارية لمستحضرات التجميل، متاجر البصريات، منصات التجارة الإلكترونية، شركات العدسات اللاصقة، وكل من يرغب في تمكين العملاء من تجربة ألوان العين افتراضياً بطريقة مبتكرة وتفاعلية."
            : "built for beauty brands, Optical Retailers, e-commerce platforms, contact lens companies, who want to let customers virtually try different eye colors." //
        }
        techName={isRTL ? "المرآة الذكية لجمال العدسات" : "Smart Mirror Lenses Glam"}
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

export default SmartMirrorLensesGlamClient;
