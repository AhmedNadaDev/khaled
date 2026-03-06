"use client";

import EyebrowOverviewSection from "@/components/sections/eyebrow-overview-section";
import { Footer } from "@/components/templates/footer";
import LipShadeOverviewSection from "@/components/sections/lip-shade-overview-section";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteHero from "@/components/templates/suite-hero";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechFeaturesEyebrow from "@/components/templates/tech-features-eyebrow";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import TechOverview from "@/components/templates/tech-overview";

interface EyebrowPageClientProps {
  dict: {
    eyebrow: {
      techName: string;
      title: string;
      description: string;
      whatIsText: string;
      whyMattersText: string;
      features: {
        leftColumn: Array<{ title: string; description: string }>;
        rightColumn: Array<{ title: string; description: string }>;
      };
    };
    techHero?: {
      vto?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
    techCTA?: {
      vto?: string;
      title?: string;
      description?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
    techOverview?: {
      title?: string;
      whatIsTechnology?: string;
      whyDoesItMatter?: string;
    };
  };
  locale: string;
}

const EyebrowPageClient = ({ dict, locale }: EyebrowPageClientProps) => {
  const isRTL = locale === "ar";

  // Transform the dictionary data to match the expected format for components
  const techFeaturesData = {
    eyebrow: {
      leftColumnFeatures: dict.eyebrow.features.leftColumn,
      rightColumnFeatures: dict.eyebrow.features.rightColumn,
    },
  };

  const techOverviewData = {
    eyebrow: {
      techName: dict.eyebrow.techName,
      whatIsText: dict.eyebrow.whatIsText,
      whyMattersText: dict.eyebrow.whyMattersText,
      imageUrl: "/images/hub/3.png",
    },
  };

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
        suiteName={isRTL ? "الحواجب" : "Eyebrow"}
        tagText={isRTL ? "تجربة الافتراضية   " : "VTO"}
        isSuite={false}
        title={dict.eyebrow?.hero?.title || dict.eyebrow.title}
        description={
          dict.eyebrow?.hero?.description || dict.eyebrow.description
        }
        video="/videos/eye-brows.mp4"
        image="/images/img-container.jpg" 
        showMedia
        dict={dict}
      />
      <LipShadeOverviewSection
        title={
          isRTL
            ? "نظرة عامة على تجربة الحواجب الافتراضية"
            : "Overview of the Eyebrow Virtual Try-On"
        }
        whatItIs={{
          title: isRTL ? "ما هي هذه التقنية؟" : "What Is It?",
          content: isRTL
            ? "أداة تجميل تعتمد على الذكاء الاصطناعي والواقع المعزز تحاكي أنماط الحواجب المختلفة في الوقت الفعلي. تقوم بتحليل ملامح الوجه وخطوط الحواجب الطبيعية، ثم تطبق أنماطاً قابلة للتخصيص عبر الكاميرا أو الصورة أو الفيديو."
            : "An AI- and AR-based beauty tool that simulates different eyebrow styles in real time. It analyzes facial features and natural brow lines, then applies customizable styles via camera, image, or video.",
        }}
        whyItMatters={{
          title: isRTL ? "لماذا هي مهمة؟" : "Why It Matters?",
          content: isRTL
            ? "في تجربة الجمال الرقمية، تعد الحواجب من أكثر الميزات تأثيراً. توفر هذه الأداة تجربة آمنة وفورية تبني ثقة المستخدم وتدفع قرارات الشراء."
            : "In digital beauty experience, eyebrows are among the most impactful features. This tool offers a safe, instant trial experience that builds user confidence and drives purchase decisions.",
        }}
        dict={dict}
        locale={locale}
      />
      <TechFeatures
        image="/images/Fire2.png"
        dict={dict}
        leftColumnFeatures={[
          {
            title: isRTL
              ? "تحليل ملامح الوجه بالذكاء الاصطناعي"
              : "AI-Powered Facial Mapping",
            description: isRTL
              ? " التقنية تتعرف على مواقع الحاجب وشكل الوجه وتطبّق الأنماط بدقة."
              : "Automatically detects brow position and face shape for precise styling.",
          },
          {
            title: isRTL
              ? " دعم شامل لجميع درجات البشرة وأشكال الوجوه"
              : "Customizable Shape and Color",
            description: isRTL
              ? "  تتكيّف تلقائياً مع لون البشرة، الإضاءة، والجهاز المستخدم."
              : "Easily switch between arches, tones, and fullness for complete experience",
          },
          {
            title: isRTL
              ? "تخصيص الشكل واللون والكثافة"
              : "Real-Time & Seamless Simulation",
            description: isRTL
              ? " تجربة سهلة لتعديل الحاجب من حيث الشكل واللون والكثافة."
              : "Instant results with no lag",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "محاكاة فورية وواقعية"
              : "Supports All Skin Tones & Face Shapes",
            description: isRTL
              ? " عرض فوري للنتائج بدون تأخير "
              : "Adapts to skin tone, lighting, and device automatically",
          },
          {
            title: isRTL ? " دعم مدخلات متعددة" : "Multi-Input Support",
            description: isRTL
              ? "سواء كاميرا مباشرة، صورة أو فيديو، تجربة في أي وقت ومن أي جهاز."
              : "Use a live camera, upload a photo, or short video, try anytime, anywhere.",
          },
          {
            title: isRTL ? "إمكانية الحفظ والمشاركة" : "Save & Share",
            description: isRTL
              ? " يمكن حفظ النمط المفضل أو مشاركته بسهولة."
              : "Users can save their augmented look or share it instantly",
          },
        ]}
        locale={locale}
      />
      <TechBenefits dict={dict} locale={locale} image="/images/face.png" />
      <TechCTA techName={dict.eyebrow.techName} dict={dict} locale={locale} />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default EyebrowPageClient;
