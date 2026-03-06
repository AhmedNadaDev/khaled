"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import GradientButton from "@/components/button/gradient-button";
import TechLaunchSection from "@/components/templates/tech-launch-section";

export default function CrawnsPageClient({ dict, locale }: any) {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ووقت التصفح",
        en: "Boost engagement and browsing time",
      },
      desc: {
        ar: "التجارب التفاعلية تدفع المستخدمين لاكتشاف المزيد من التصاميم.",
        en: "Interactive experiences keep users exploring more styles.",
      },
    },
    {
      title: {
        ar: "تقليل معدلات الإرجاع",
        en: "Reduce return rates",
      },
      desc: {
        ar: "التصور الدقيق يقلل من القلق المرتبط بالحجم أو الملاءمة.",
        en: "Accurate visualization minimizes size and fit uncertainty.",
      },
    },
    {
      title: {
        ar: "تعزيز الإحساس بالفخامة",
        en: "Enhance premium perception",
      },
      desc: {
        ar: "جودة العرض العالية تُبرز الحرفية والتفاصيل الفاخرة.",
        en: "High-quality rendering showcases craftsmanship and luxury details.",
      },
    },
    {
      title: {
        ar: "زيادة معدلات الشراء",
        en: "Increase conversions",
      },
      desc: {
        ar: "الثقة تؤدي إلى قرارات شراء أسرع.",
        en: "Confidence leads to faster purchase decisions.",
      },
    },
    {
      title: {
        ar: "تجربة سلسة على جميع الأجهزة",
        en: "Seamless across devices",
      },
      desc: {
        ar: "متوافق بالكامل مع الهواتف المحمولة والأجهزة اللوحية وأجهزة الكمبيوتر.",
        en: "Fully compatible with mobiles, tablets and desktops.",
      },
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
      {/* Nav Bar */}
      <div className="absolute inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>

      {/* hero*/}
      <SuiteHero
        isSuite={false}
        suiteName={isRTL ? "التيجان" : "Crowns"}
        tagText={isRTL ? "تجربة افتراضية" : "VTO"}
        title={
          isRTL
            ? "أعد تعريف طريقة بيع التيجان عبر الإنترنت."
            : "Redefine how you sell crowns online."
        }
        description={
          isRTL
            ? "قدّم لعملائك تجربة قياس افتراضي تفاعلية وواقعية للغاية تُمكّنهم من رؤية كيف سيبدو التاج على رؤوسهم خلال ثوانٍ، ومن أي جهاز، باستخدام تقنيات الذكاء الاصطناعي والواقع المعزز."
            : "Offer your customers an interactive, hyper-realistic virtual try-on experience that shows how a crown looks on their head in seconds, from any device, powered by AI and Augmented Reality."
        }
        video="/videos/tag.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />

      {/* Overview Section */}
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة التيجان الافتراضية"
            : "Overview of Crowns VTO"
        }
        videoSrc="/videos/crowns.mp4"
        whatItIs={{
          title: isRTL ? "ما هى؟" : "What is it?",
          content: isRTL
            ? "حل قياس افتراضي ذكي يتيح للمستخدمين تجربة التيجان مباشرة على رؤوسهم مع محاكاة دقيقة للحجم، والموضع، والبنية، باستخدام الكاميرا المباشرة أو صورة مرفوعة أو فيديو."
            : "An intelligent virtual try-on solution that allows users to preview crowns directly on their head with precise simulation of scale, placement, and structure using a live camera, uploaded photo, or video.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هى مهمة؟" : "Why does it matter?",
          content: isRTL
            ? "التيجان قطع جريئة وملفتة للأنظار، وغالبًا ما يتم اختيارها للمناسبات الخاصة، والعروض، والإطلالات الفاخرة، أو الاستخدامات الاحتفالية والرسمية. يحتاج العملاء إلى رؤية كيفية استقرار التاج على الرأس وكيف ينسجم مع ملامح الوجه وتسريحة الشعر. تقنية تجربة التيجان الافتراضية تزيل التخمين والتردد، وتمنح العملاء قرارات شراء واثقة ومدروسة."
            : "Crowns are bold, statement pieces often chosen for special occasions, performances, luxury styling, or ceremonial looks. Customers need to see exactly how the crown sits and complements their face and hairstyle. Crowns VTO removes guesswork and hesitation, enabling confident, informed purchases.",
        }}
        dict={dict}
        locale={locale}
      />

      {/* Features */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع ذكي للرأس والشعر"
              : "Smart head & hair tracking",
            description: isRTL
              ? "يكتشف شكل الرأس وخط الشعر والموضع لضمان تثبيت التاج بشكل طبيعي وآمن."
              : "Detects head shape, hairline, and positioning to place the crown naturally and securely.",
          },
          {
            title: isRTL
              ? "واقعية الخامات واللمعان"
              : "Material & shine realism",
            description: isRTL
              ? "يحاكي التشطيبات المعدنية والأحجار الكريمة والتفاصيل العاكسة مع إضاءة ديناميكية لمظهر فاخر وحيوي."
              : "Simulates metallic finishes, gemstones, and reflective details with dynamic lighting for a luxurious, lifelike appearance.",
          },
          {
            title: isRTL
              ? "التبديل الفوري بين التصاميم"
              : "Instant style switching",
            description: isRTL
              ? "قارن بين عدة تصميمات للتيجان وانتقل بينها بسهولة وسلاسة."
              : "Compare multiple crown designs and switch between them seamlessly.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "محاكاة بالحجم الحقيقي" : "True-to-scale simulation",
            description: isRTL
              ? "يعرض أبعادًا واقعية من حيث الحجم والارتفاع والتناسب لتعكس الشكل الحقيقي للتاج عند ارتدائه."
              : "Displays realistic size, height, and proportions to reflect how the crown will actually look when worn.",
          },
          {
            title: isRTL ? "خيارات إدخال مرنة" : "Flexible input options",
            description: isRTL
              ? "جرّب التاج عبر الكاميرا المباشرة أو صورة مرفوعة أو فيديو — في أي وقت ومن أي مكان."
              : "Try-on via live camera, uploaded photo, or video — anytime, anywhere.",
          },
        ]}
        image="/images/Fire2.png"
        dict={dict}
        locale={locale}
      />

      {/* Benefits */}
      <TechBenefits
        image="/images/face.png"
        dict={{
          techBenefits: { title: "Benefits", benefits: myBenefitsTranslation },
        }}
        locale={locale}
      />

      {/*  TechCTA*/}
      <TechCTA
        title={isRTL ? "لمن صُممت هذه التقنية؟" : "Who is this designed for?"}
        description={
          isRTL
            ? "مخصصة للعلامات التجارية الفاخرة، ومتاجر المجوهرات والإكسسوارات، ومصممي الأزياء التنكرية، وموردي الفعاليات، والمصممين، ومنصات التجارة الإلكترونية التي ترغب في عرض التيجان بطريقة رقمية غامرة وتفاعلية."
            : "Tailored for luxury brands, jewelry and accessory retailers, costume designers, event suppliers, stylists, and e-commerce platforms looking to showcase crowns in an immersive and engaging digital format."
        }
        techName={isRTL ? "التيجان  " : "Crowns"}
        dict={dict}
        locale={locale}
      />

      {/*  Footer*/}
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
}
