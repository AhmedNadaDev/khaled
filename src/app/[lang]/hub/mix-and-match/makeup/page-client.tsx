"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface MakeupMixMatchPageClientProps {
  dict: any;
  locale: string;
}

const MakeupMixMatchPageClient = ({
  dict,
  locale,
}: MakeupMixMatchPageClientProps) => {
  const isRTL = locale === "ar";

  // Data extracted from image_c2bb79.png (Lips), image_c2bb91.png (Eyes), image_c2bb95.png (Face)
  const slides: SuiteCarouselSlide[] = [
    {
      key: "lip-suite",
      title: isRTL ? "جناح الشفاه" : "Lip Suite", //
      subtitle: isRTL ? "كل ما تحتاجه لشفاه مثالية " : "The Perfect Pout",
      description: isRTL
        ? "تمنح المستخدم القدرة على اختيار اللون، التحديد، والحجم المثالي للشفاه، الافتراضية، وبكل دقة."
        : "Empower users to choose their perfect lip color, shape, and volume, all virtually, with unmatched accuracy.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/makeup/lip-suite",
      keyFeatures: isRTL
        ? [
            "تجربة أحمر الشفاه الافتراضية",
            "تجربة محدد الشفاه الافتراضية",
            "تجربة نفخ الشفاه الافتراضية",
          ]
        : [
            "Virtual Lip Shade Try-On", //
            "Virtual Lip Contour Try-On", //
            "Virtual Lip Plump Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "تتبع دقيق للشفاه يحدد الحواف والمنحنيات",
            "محاكاة واقعية للأنسجة (مطفى، لامع، ساتان)",
            "تعديل الحجم واللون فوراً",
          ]
        : [
            "Precision tracking maps lip edges and curves",
            "Realistic texture simulation (matte, gloss, satin)",
            "Instant volume and color adjustment",
          ],
    },
    {
      key: "eye-suite",
      title: isRTL ? "مجموعة العيون" : "Eye Suite", //
      subtitle: isRTL ? "كل ما تحتاجه لنظرة خاطفة" : "Captivating Gaze",
      description: isRTL
        ? "امنح عملائك الإطلالة المثالية من خلال تجربة واقعية لألوان الظلال، الكحل، الرموش والمزيد."
        : "Give your users the perfect eye look through realistic try-ons for shadows, eyeliner, lashes, and more.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/makeup/eye-suite",
      keyFeatures: isRTL
        ? [
            "تجربة الحواجب الافتراضية",
            "تجربة ظلال العيون الافتراضية",
            "تجربة الآيلاينرالافتراضية",
            "تجربة الماسكارا الافتراضية",
            "تجربة الرموش الصناعية الافتراضية"
          ]
        : [
            "Virtual Lashes & Mascara Try-On", //
            "Virtual Eyeliner Try-On", //
            "Virtual Eyebrow & Eyeshadow Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "يكتشف شكل العين والجفن بدقة",
            "يطبق المكياج مع مراعاة الرمش وحركة العين",
            "دمج طبقات متعددة (ظلال + كحل + رموش)",
          ]
        : [
            "Detects eye shape and eyelid precisely",
            "Applies makeup accounting for blinking and movement",
            "Combines multiple layers (shadow + liner + lashes)",
          ],
    },
    {
      key: "face-suite",
      title: isRTL ? "مجموعة الوجه" : "Face Suite", //
      subtitle: isRTL ? "كل ما تحتاجه لبشرة خالية من العيوب" : "Flawless Skin",
      description: isRTL
        ? "البشرة المثالية تبدأ من هنا، جرب كريم الأساس، البلاشر، الكونتور والهايلايتر قبل اتخاذ القرار."
        : "Flawless skin starts here, let users try foundation, concealer, blush, contour, bronzer, and highlighter before they commit.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/makeup/face-suite",
      keyFeatures: isRTL
        ? [
            "تجربة كريم الأساس الافتراضية",
            "تجربة الكونسيلرالافتراضية",
            "تجربة أحمر الخدود الافتراضية",
            "تجربة الكونتور الافتراضية",
            "تجربة الهايلايتر الافتراضية",
            "تجربة البرونزر الافتراضية",
          ]
        : [
            "Virtual Foundation & Concealer Try-On", //
            "Virtual Blusher & Contour Try-On", //
            "Virtual Highlighter & Bronzer Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "تحليل لون البشرة والملمس",
            "مزج المنتج الافتراضي ليبدو طبيعياً على البشرة",
            "محاكاة تأثيرات الإضاءة على الكونتور والهايلايتر",
          ]
        : [
            "Skin tone and texture analysis",
            "Virtual product blending for a natural finish",
            "Simulates lighting effects on contour and highlighter",
          ],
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

      {/* Hero Section */}
      <SuiteHero
        video="/videos/mix&match/makeup.mp4"
        dict={dict}
        locale={locale}
        suiteName={
          isRTL ? "مزج وتنسيق المكياج" : "Makeup Mix'n'Match" //
        }
        title={
          isRTL
            ? "إطلالة متكاملة، في تجربة ذكية واحدة."
            : "A Complete Virtual Look, In One Smart Experience" //
        }
        description={
          isRTL
            ? "حوّل تسوق المكياج الرقمي إلى تجربة واقعية وشخصية. تتيح مجموعة المزج والتنسيق للمكياج للمستخدمين دمج وتجربة عدة منتجات مثل أحمر الشفاه، الكونتور، وظلال العيون فورياً دون تجارب فعلية أو زيارة المتجر"
            : "Turn beauty shopping into a hyper-realistic, personal experience. Makeup Mix'n'Match Suite lets customers try multiple products together instantly, lipstick, contour, eyeshadow, and more, without physical trials or store visits" //
        }
      />

      {/* Carousel Section */}
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL ? "تجربة افتراضية، موحدة" : "Virtual Try-On, Unified" //
        }
        description={
          isRTL
            ? "كل ما يحتاجه عملائك لاستعراض إطلالتهم الكاملة في منصة رقمية واحدة سلسة"
            : "All your customers need to preview their complete beauty look in one seamless digital platform." //
        }
      />

      {/* Benefits / SuiteLines Section */}
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "كيف يفيد جناح مزج وتنسيق المكياج علامتك التجارية؟"
            : "Makeup Mix'n'Match Suite Empowers Modern Beauty Brands" //
        }
        items={[
          {
            title: isRTL ? "تجربة شاملة" : "All-In-One Discovery", //
            description: isRTL
              ? "دمج عدة منتجات في جلسة واحدة"
              : "Let shoppers try a full Make-up look in one session.", //
            color: "#A44C58",
          },
          {
            title: isRTL ? "ثقة أعلى" : "Boosts Sales", //
            description: isRTL
              ? "معاينات دقيقة وواقعية"
              : "By showing how products work together in real life.", //
            color: "#D67C4E",
          },
          {
            title: isRTL ? "تقليل المرتجعات" : "Fewer Returns", //
            description: isRTL
              ? "توقعات صحيحة من البداية"
              : "Accurate previews help set the right expectations.", //
            color: "#F3B556",
          },
          {
            title: isRTL ? "مثالي للمؤثرين والمتاجر الذكية" : "Drives UGC", //
            description: isRTL
              ? "تجميل قابل للتسوق فورياً"
              : "Encourages shareable, influencer-ready content.", //
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "تفاعل أكبر" : "Deeper Interaction", //
            description: isRTL
              ? "جلسات أطول وتجربة أعمق"
              : "Keep shoppers exploring and interacting longer.", //
            color: "#7CF79D",
          },
          {
            title: isRTL ? "متعدد المنصات" : "Easy Integration", //
            description: isRTL
              ? "يعمل على الويب، التطبيق، وشاشات المتاجر"
              : "Works with sites, apps, and smart mirrors.", //
            color: "#62B5D1",
          },
        ]}
      />

      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default MakeupMixMatchPageClient;
