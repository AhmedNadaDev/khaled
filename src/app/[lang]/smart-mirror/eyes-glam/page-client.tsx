"use client";

import {
  Fingerprint,
  Mic,
  MousePointerClick,
  Palette,
  ScanFace,
  Share2,
  ShieldCheck,
  Sparkles,
  SplitSquareHorizontal,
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

interface SmartMirrorEyesGlamClientProps {
  dict: any; // Using any to be flexible with the dict structure
  locale: string;
}

const SmartMirrorEyesGlamClient = ({
  dict,
  locale,
}: SmartMirrorEyesGlamClientProps) => {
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

      {/* Hero Section [Source: image_b76d72.png] */}
      <SuiteHero
        isSuite={false}
        suiteName={isRTL ? "جناح عيون المرآة الذكية" : "Eyes Glam"}
        tagText={isRTL ? "جناح" : "Smart Mirror"}
        title={
          isRTL
            ? "اكتشف مكياج العيون بتقنية الواقع المعزز والتجربة الصوتية"
            : "Transform Eye Makeup Discovery With AR & Voice-Powered Try-On" //
        }
        description={
          isRTL
            ? "اسمح للمتسوقين بالتبديل بين الإطلالات الجريئة أو الطبيعية أو الفنية فوراً، ليروا بالضبط كيف يعزز كل منتج عيونهم، دون لمس شاشة أو عينة اختبار."
            : "Let Shoppers switch between bold, natural, or artistic looks instantly, seeing exactly how each product enhances their eyes, without ever touching a screen or tester" //
        }
        video="/videos/smart-mirror-eyes.mp4"
        dict={dict}
        locale={locale}
      />

      {/* Overview Section [Source: image_b76d74.png, image_b76d8c.png] */}
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على جناح عيون المرآة الذكية"
            : "Overview Of The Smart Mirror Eyes Glam" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هو جناح عيون المرآة الذكية؟"
            : "What Is Smart Mirror Eyes Glam?", //
          content: isRTL
            ? "حل مرآة ذكية مصمم لتجارب مكياج عيون تفاعلية وصحية وواقعية للغاية. باستخدام التعرف على الوجه المدعوم بالذكاء الاصطناعي، يكتشف بدقة شكل العين وخط الرموش ومناطق الجفن، ثم يطبق المنتجات رقمياً بدقة ملليمترية. مع التنقل الصوتي."
            : "A smart mirror solution designed for interactive, hygienic, and ultra-realistic eye makeup experiences. Using AI-powered facial recognition, it accurately detects eye shape, lash line, and lid areas, then applies products digitally with millimeter precision. With voice-activated navigation.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هو مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "مكياج العيون هو أحد أكثر الفئات تجريبية وتحدياً للمتسوقين. اختبار الكحل والمسكارا وظلال العيون في المتجر غالباً ما يكون فوضوياً ويستغرق وقتاً وغير صحي. يوفر هذا الجناح حلاً آمناً وبدون لمس يعزز الثقة ويمكّن العملاء من استكشاف الأنماط بحرية واتخاذ قرارات شراء أسرع."
            : "Eye makeup is one of the most experimental yet challenging categories for shoppers. Testing eyeliners, mascaras, eyeshadows, or lashes in-store is often messy, time-consuming, and unhygienic. Smart Mirror Eyes Glam provides a safe, touchless, and confidence-boosting solution that empowers customers to explore styles freely and make faster purchase decisions.", //
        }}
        dict={dict}
        locale={locale}
      />

      {/* Features Section [Source: image_b76d8e.png] */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خرائط دقيق للعين بالذكاء الاصطناعي"
              : "AI Precision Eye Mapping", //
            description: isRTL
              ? "يكتشف شكل العين وخطوط الرموش والجفون لتطبيق منتج واقعي للغاية"
              : "Detects eye shape, lash lines, and lids for ultra-realistic product application", //
          },
          {
            title: isRTL
              ? "جناح منتجات العيون الكامل"
              : "Full Eye Product Suite", //
            description: isRTL
              ? "ظلال العيون، الكحل، الحواجب، المسكارا، والرموش يتم اختبارها افتراضياً في الوقت الفعلي"
              : "Eyeshadow, eyeliners, eyebrows, mascaras, and lashes tested virtually in real time", //
          },
          {
            title: isRTL ? "مقارنات جنباً إلى جنب" : "Side-by-Side Comparisons", //
            description: isRTL
              ? "قارن بين مظهر العيون قبل وبعد قبل اتخاذ القرار"
              : "Compare before and after eye looks prior to making a choice", //
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "تبديل المظهر بالتحكم الصوتي"
              : "Voice-Controlled Look Switching", //
            description: isRTL
              ? "التبديل بين الظلال، أنماط الكحل، تأثيرات المسكارا، أو الرموش باستخدام أوامر صوتية بسيطة"
              : "Switch between shades, eyeliner styles, mascara effects, or lashes using simple voice commands", //
          },
          {
            title: isRTL
              ? "أنماط وتشطيبات متعددة"
              : "Multiple Styles & Finishes", //
            description: isRTL
              ? "من المظاهر الطبيعية الدقيقة إلى العيون الدخانية الدرامية، عاين تنوعاً لا نهائياً فوراً"
              : "From subtle nude looks to dramatic smoky eyes, instantly preview endless variations", //
          },
          {
            title: isRTL ? "حفظ ومشاركة" : "Save & Share", //
            description: isRTL
              ? "يمكن للمستخدمين حفظ مظهرهم المعزز أو مشاركته فوراً"
              : "Users can save their augmented look or share it instantly", //
          },
        ]}
        image="/images/smart-mirror/eyes-glam-features.png" // Placeholder based on context
        dict={dict}
        locale={locale}
      />

      {/* Benefits Section [Source: image_b610ce.png] */}
      <TechBenefits
        image="/images/face.png"
        dict={dict}
        locale={locale}
        title={isRTL ? "الفوائد" : "Key Benefits"} //
        Data={[
          {
            title: isRTL ? "غامرة وتفاعلية" : "Immersive & Interactive", //
            desc: isRTL
              ? "تجذب انتباه العملاء بمعاينات جذابة في الوقت الفعلي تشجع على الاستكشاف الأطول"
              : "Captures customer attention with engaging, real-time previews that encourage longer exploration", //
            icon: Fingerprint,
          },
          {
            title: isRTL ? "يعزز التحويلات" : "Boosts Conversions", //
            desc: isRTL
              ? "يقدم معاينات منتجات واقعية تقلل التردد وتبني الثقة"
              : "Delivers realistic, true-to-life product previews that reduce hesitation and build trust", //
            icon: TrendingUp,
          },
          {
            title: isRTL ? "صحي وبدون تلامس" : "Hygienic & Contact-Free", //
            desc: isRTL
              ? "يوفر رحلة تسوق آمنة عن طريق إزالة الحاجة إلى العينات المادية أو لمس الشاشة"
              : "Provides a safe, touchless shopping journey by removing the need for physical testers or screen interaction", //
            icon: ShieldCheck,
          },
          {
            title: isRTL ? "وصول سلس" : "Frictionless Access", //
            desc: isRTL
              ? "يعمل بجهد أقل مع الأوامر الصوتية وتقنية التجربة بالواقع المعزز"
              : "Works effortlessly with voice commands and AR try-on technology across smart mirrors and kiosks", //
            icon: MousePointerClick,
          },
        ]}
      />

      {/* CTA Section [Source: image_b76d90.png] */}
      <TechCTA
        title={
          isRTL ? "لمن صُممت هذه التقنية؟" : "Who Is This Technology Built For?" //
        }
        description={
          isRTL
            ? "مصممة خصيصاً لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة للجمال عبر الإنترنت، وخبراء المكياج، والمؤثرين الذين يتطلعون لعرض منتجات العيون افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase eye products virtually in a creative and engaging way" //
        }
        techName={isRTL ? "عيون المرآة الذكية" : "Smart Mirror Eyes Glam"}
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

export default SmartMirrorEyesGlamClient;
