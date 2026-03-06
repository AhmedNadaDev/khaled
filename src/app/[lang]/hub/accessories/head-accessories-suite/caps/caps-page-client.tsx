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

export default function CapsPageClient({ dict, locale }: any) {
  const isRTL = locale === "ar";
  const myBenefitsTranslation = [
    {
      title: {
        ar: "زيادة التفاعل ووقت التصفح",
        en: "Boost engagement and browsing time",
      },
      desc: {
        ar: "تجارب القياس التفاعلية تشجع المستخدمين على البقاء لفترة أطول والاستكشاف بشكل أعمق.",
        en: "Interactive try-ons encourage longer sessions and deeper exploration.",
      },
    },
    {
      title: {
        ar: "تقليل معدلات الإرجاع",
        en: "Reduce return rates",
      },
      desc: {
        ar: "يعرف العملاء بالضبط كيف سيناسبهم الكاب قبل الشراء.",
        en: "Customers know exactly how the cap fits before purchasing.",
      },
    },
    {
      title: {
        ar: "إلهام الاكتشاف",
        en: "Inspire discovery",
      },
      desc: {
        ar: "يجرّب المستخدمون أنماطًا وألوانًا ربما لم يفكروا بها من قبل.",
        en: "Users experiment with styles and colors they might not try otherwise.",
      },
    },
    {
      title: {
        ar: "معدلات تحويل أعلى",
        en: "Higher conversion rates",
      },
      desc: {
        ar: "الثقة تؤدي مباشرة إلى قرارات شراء أسرع.",
        en: "Confidence leads directly to faster buying decisions.",
      },
    },
    {
      title: {
        ar: "سلس عبر جميع الأجهزة",
        en: "Seamless across devices",
      },
      desc: {
        ar: "محسّن بالكامل للعمل على الجوال والتابلت وسطح المكتب.",
        en: "Fully optimized for mobile, tablet and desktop.",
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
        suiteName={isRTL ? "الكابات " : "Caps"}
        tagText={isRTL ? "تجربة افتراضية" : "VTO"}
        title={
          isRTL
            ? "أعد تعريف طريقة بيع الكابات عبر الإنترنت."
            : "Redefine how you sell caps online."
        }
        description={
          isRTL
            ? "قدّم لعملائك تجربة تجربة افتراضية تفاعلية وواقعية للغاية تُظهر بالضبط كيف يبدو الكاب على رؤوسهم خلال ثوانٍ، ومن أي جهاز، مدعومة بالذكاء الاصطناعي والواقع المعزز. هذه التقنية لا تكتفي بعرض المنتج فقط، بل تضعه في سياقه الحقيقي، مما يساعد المتسوقين على تصور المقاس، والأسلوب، والطابع، ويعزز الثقة ويسرّع قرارات الشراء."
            : "Offer your customers an interactive, hyper-realistic try-on experience that shows exactly how a cap looks on their own head in seconds, from any device, powered by AI and Augmented Reality. This technology doesn’t just display the product, it places it in context, helping shoppers visualize fit, style, and attitude, boosting confidence and driving faster purchase decisions."
        }
        video="/videos/cap.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />

      {/* Overview Section */}
      <LipShadeOverviewSection
        videoSrc="/videos/caps.mp4"
        title={
          isRTL
            ? "نظرة عامة على تجربة الكابات الافتراضية"
            : "Overview of Caps VTO"
        }
        whatItIs={{
          title: isRTL ? "ما هى؟" : "What is it?",
          content: isRTL
            ? "حل ذكي يتيح للمستخدمين معاينة الكابات مباشرة على رؤوسهم مع محاكاة دقيقة للحجم، وزاوية الحافة، والعمق، والمقاس باستخدام الكاميرا المباشرة أو صورة أو فيديو مرفوع."
            : "An intelligent virtual try-on solution that allows users to preview caps directly on their head with precise simulation of size, brim angle, depth, and fit using a live camera, uploaded photo, or video.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هى مهمة؟" : "Why does it matter?",
          content: isRTL
            ? "الكابات عنصر أساسي في تحديد الأسلوب وشخصي للغاية، من الطابع الرياضي إلى ستايل الشارع. يتردد العملاء عندما لا يستطيعون رؤية كيف سيتناسب الشكل أو ارتفاع الجزء الأمامي أو انحناء الحافة معهم. تزيل تجربة الكابات الافتراضية هذا التخمين، ويمكّنهم من اتخاذ قرارات واثقة وفورية."
            : "Caps are style-defining and highly personal, from sporty to streetwear. Customers hesitate when they can’t see how shape, front panel height, or brim curve will suit them. Caps VTO removes the guesswork, enabling confident, instant decisions.",
        }}
        dict={dict}
        locale={locale}
      />
      {/* Features */}
      <TechFeatures
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تتبع ذكي للرأس والوجه"
              : "Smart head & face tracking",
            description: isRTL
              ? "يكتشف موضع الرأس وتفاصيله وحركته لضمان وضع القبعة بشكل طبيعي وثابت."
              : "Detects head position, contours, and movement to ensure natural, stable cap placement.",
          },
          {
            title: isRTL
              ? "واقعية المواد والخامات"
              : "Material & texture realism",
            description: isRTL
              ? "يعرض تفاصيل الأقمشة مثل القطن، والشبك، والدنيم، أو التطريز بإضاءة وظلال واقعية."
              : "Showcases fabric details like cotton, mesh, denim, or embroidery with lifelike lighting and shadows.",
          },
          {
            title: isRTL ? "تبديل فوري بين الأنماط" : "Instant style switching",
            description: isRTL
              ? "التنقل السريع بين الألوان وأنماط الكابات في الوقت الفعلي."
              : "Quickly toggle between colors and cap styles in real time.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "محاكاة بالحجم الحقيقي" : "True-to-scale simulation",
            description: isRTL
              ? "يعرض الحجم الحقيقي، وانحناء الحافة، والبنية، والعمق لمظهر وإحساس واقعيين."
              : "Displays accurate size, brim curve, structure, and depth for a realistic look and feel.",
          },
          {
            title: isRTL ? "خيارات إدخال مرنة" : "Flexible input options",
            description: isRTL
              ? "التجربة عبر كاميرا مباشرة أو صورة أو فيديو مرفوع في أي وقت ومن أي مكان."
              : "Try-on through live camera, uploaded photo, or video anytime, anywhere.",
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
        title={isRTL ? "لمن صُمم هذا الحل؟" : "Who is this designed for?"}
        description={
          isRTL
            ? "مُصمم لعلامات أزياء الشارع، والعلامات الرياضية، وتجار الموضة، والعلامات العصرية، ومنصات التجارة الإلكترونية التي تسعى لعرض الكابات وأغطية الرأس بطريقة تفاعلية وعصرية تتماشى مع توقعات المتسوقين اليوم."
            : "Tailored for streetwear brands, sportswear labels, fashion retailers, lifestyle brands, and e-commerce platforms looking to showcase caps and headwear in an interactive, modern way that resonates with today’s shoppers."
        }
        techName={isRTL ? "الكابات  " : "Caps"}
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
