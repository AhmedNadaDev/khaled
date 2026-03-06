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

interface SmartMirrorLipsGlamClientProps {
  dict: any;
  locale: string;
}

const SmartMirrorLipsGlamClient = ({
  dict,
  locale,
}: SmartMirrorLipsGlamClientProps) => {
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
        suiteName={isRTL ? "المرآة الذكية لجمال الشفاه" : "Lips Glam"}
        tagText={isRTL ? "جناح" : "Smart Mirror"}
        title={
          isRTL
            ? "ساعد عملائك في اكتشاف إطلالة الشفاه المثالية"
            : "Help Your Shoppers Discover Their Perfect Lip Look Instantly" //
        }
        description={
          isRTL
            ? "تتيح هذه المرآة الذكية المدعومة بالواقع المعزز للمستخدمين تجربة أحمر الشفاه ومكبرات الشفاه والمحددات في الوقت الفعلي، دون الحاجة لعينات اختبار أو لمس المنتجات. سواء في المتجر أو عبر الإنترنت، يستمتع العملاء بنتائج واقعية للغاية معززة بأوامر صوتية بدون استخدام اليدين."
            : "This AR-powered smart mirror lets users try on lipsticks, plumpers, and liners in real time, without testers, or touching products. Whether in-store or online, customers enjoy ultra-realistic results enhanced with hands-free voice commands" //
        }
        video="/videos/smart-mirror-lips.mp4"
        dict={dict}
        locale={locale}
      />

      {/* Overview Section */}
      <LipShadeOverviewSection
        title={
          isRTL
            ? "لمحة عن المرآة الذكية لجمال الشفاه"
            : "Overview Of The Smart Mirror Lips Glam" //
        }
        whatItIs={{
          title: isRTL
            ? "ما هو جناح شفاه المرآة الذكية؟"
            : "What Is Smart Mirror Lips Glam?", //
          content: isRTL
            ? "مرآة ذكية متطور تتيح تجربة منتجات الشفاه بشكل واقعي وتفاعلي. مدعوم بتقنيات الواقع المعزز والذكاء الاصطناعى، تحدد شكل ولون الشفاه مباشرة وتطبق الألوان بدقة فائقة. يمكن للعملاء استكشاف إطلالات الشفاه بمجرد إصدار أوامر صوتية، لتصبح تجربة التسوق ممتعة، تفاعلية، وخالية من اللمس."
            : "A next-generation smart mirror designed to bring lip products try-on to life. Powered by advanced AR + AI, it instantly detects lip shape and tone, then applies shades with flawless precision. Customers can explore lip looks by simply speaking commands, making the journey interactive, fun, and entirely contact-free.", //
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هو مهم؟" : "Why Does It Matter?", //
          content: isRTL
            ? "منتجات الشفاه من أكثر منتجات التجميل شراءً، لكن العملاء غالبًا يترددون بسبب المخاوف الصحية أو الشك في اللون المناسب. تحل المرآة الذكية هذه المشكلة، مقدمة معاينة واقعية وفورية بدون لمس، مع تنقل صوتي بسيط يجعل اختيار اللون أسرع وأنظف وأكثر تفاعلًا."
            : "Lipsticks are one of the most purchased beauty products, but shoppers often hesitate due to hygiene concerns or uncertainty about shades. Smart Mirror Lips Glam eliminates these barriers, delivering contact-free, hyper-realistic previews with intuitive voice navigation that makes choosing faster, cleaner, and more engaging.", //
        }}
        dict={dict}
        locale={locale}
      />

      {/* Features Section */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم الشفاه بالوقت الحقيقي"
              : "Real-Time Lip Tracking & Color Mapping",
            description: isRTL
              ? " يكشف النظام عن منحنيات الشفاه الطبيعية ويطبق الألوان والتأثيرات بدقة تحاكي الواقع."
              : "AI detects lip shape and applies shade in real time across camera or media upload.",
          },
          {
            title: isRTL ? "مكتبة ألوان متنوعة" : "Diverse Color Library",
            description: isRTL
              ? "من الدرجات الهادئة إلى الجريئة، يمكن للعملاء استكشاف جميع الألوان بشكل تفاعلي."
              : "From nudes to bolds, customers can explore the full color collection interactively",
          },
          {
            title: isRTL ? "حفظ ومشاركة الإطلالات" : "Save & Share Looks",
            description: isRTL
              ? "يمكن للعملاء حفظ إطلالاتهم أو مشاركتها"
              : "Customers can save their looks or share them on social media to drive organic brand buzz.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "التنقل بالأوامر الصوتية"
              : "Voice Command Navigation",
            description: isRTL
              ? "استبدل الألوان، اللمسات النهائية، أو الأسلوب بمجرد التحدث، دون لمس الشاشة أو الأجهزة."
              : "Switch shades, finishes, or styles simply by speaking, no need to touch screens or devices",
          },
          {
            title: isRTL ? "تخصيص اللمسات النهائية" : "Finish Customization",
            description: isRTL
              ? "جرب مختلف النهايات مثل المطفي، الساتان، اللامع، أو المعدني."
              : "Try out different textures like matte, satin, glossy, or metallic finishes",
          },
        ]}
        image="/images/smart-mirror/lips-glam-features.png"
        dict={dict}
        locale={locale}
      />

      {/* Benefits Section */}
      <TechBenefits
        image="/images/face.png"
        dict={dict}
        locale={locale}
        title={isRTL ? "الفوائد" : "Benefits"}
        Data={[
          {
            title: isRTL
              ? "تحوّل تجربة التسوق إلى رحلة غامرة ومستقبلية مدعومة بالأوامر الصوتية والواقع المعزز."
              : "Transform shopping into an immersive, futuristic journey powered by voice commands and augmented reality.",
            desc: isRTL
              ? "المعاينات التفاعلية تحفّز المستخدمين على الاستكشاف لفترة أطول."
              : "Interactive previews keep users exploring longer.",
            icon: Fingerprint,
          },
          {
            title: isRTL ? "تقليل الهدر والمرتجعات" : "Reduces Return Rates",
            desc: isRTL
              ? "لا حاجة للعينات المادية، والمعاينة الواقعية تقلل من شراء المنتجات الخاطئة."
              : "Realistic shade previews lower buyer’s remorse and mismatched expectations.",
            icon: TrendingUp,
          },
          {
            title: isRTL
              ? "تعزيز اكتشاف المنتجات"
              : "Enhances Product Discovery",
            desc: isRTL
              ? "يشجع العملاء على استكشاف الظلال والنهايات التي ربما يتجاهلونها عادة."
              : "Customers can test shades they wouldn’t normally consider.",
            icon: MousePointerClick,
          },
          {
            title: isRTL ? "زيادة المبيعات والتحويلات" : "Increase Conversions",
            desc: isRTL
              ? "العملاء الواثقون من اختيارهم يشترون أكثر ويتخذون قرارات الشراء بسرعة أكبر."
              : "Confident shoppers are more likely to buy.",
            icon: TrendingUp,
          },
          {
            title: isRTL ? "تقديم رؤى العملاء" : "Works Across Devices",
            desc: isRTL
              ? "توفر بيانات دقيقة حول أكثر الألوان، اللمسات النهائية والإطلالات جاذبية للعملاء."
              : "Fully responsive on mobile, tablet, desktop, and smart mirrors.",
            icon: MousePointerClick,
          },
          {
            title: isRTL ? "آمنة ومستدامة" : "Hygienic and Sustainable",
            desc: isRTL
              ? "التفاعل بدون لمس باستخدام الأوامر الصوتية يضمن رحلة تسوق أكثر نظافة وصديقة للبيئة."
              : "Turn curiosity into commitment by helping shoppers find their perfect shade faster. Designed for cosmetics brands, e-commerce stores, online retail platforms, beauty experts, and influencers who want to showcase virtual lipstick products in an innovative and engaging way.",
            icon: Fingerprint,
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
            ? "مصممة خصيصاً لعلامات مستحضرات التجميل، ومتاجر التجارة الإلكترونية، وتجار التجزئة للجمال عبر الإنترنت، وخبراء المكياج، والمؤثرين الذين يتطلعون لعرض منتجات الشفاه افتراضياً بطريقة إبداعية وجذابة"
            : "Tailored for cosmetics brands, e-commerce stores, online beauty retailers, makeup artists, and beauty influencers looking to showcase lip products products virtually in a creative and engaging way" //
        }
        techName={isRTL ? "شفاه المرآة الذكية" : "Lips Glam Smart Mirror "}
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

export default SmartMirrorLipsGlamClient;
