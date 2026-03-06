"use client";
import GradientButton from "@/components/button/gradient-button";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface LipSuitePageClientProps {
  dict: {
    makeupSuites: {
      lipSuite: {
        title: string;
        subtitle: string;
        suiteName: string;
        carouselTitle: string;
        carouselDescription: string;
        slides: Array<{
          key: string;
          title: string;
          subtitle?: string;
          description: string;
        }>;
      };
    };
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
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
  };
  locale: string;
}

const LipSuitePageClient = ({ dict, locale }: LipSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "shade",
      title: isRTL ? " تجربة أحمر الشفاه الافتراضية" : "Lip Shade VTO",
      subtitle: isRTL
        ? "مكن عملائك من إيجاد احمر الشفاه المناسب لهم فوراً"
        : "Instantly find the perfect lip color",
      description: isRTL
        ?  " دع عملائك يختبرون درجات أحمر الشفاه في الوقت الفعلي مع تجربة أحمر الشفاه الافتراضية التى تقدم معاينات فائقة الواقعية لكل لمسة نهائية."
        : "Let users explore and compare lipstick shades in real time with Lip Shade VTO, offering hyper-realistic previews ",
      video: "/videos/lip-shade.mp4",
      link: "/hub/makeup/lip-suite/lip-shade",
      howItWorks: [
        isRTL
          ? "يتعرف الذكاء الاصطناعي على شكل الشفاه ولون البشرة لتطبيق دقيق"
          : "AI maps lip shape and skin tone for seamless application",
        isRTL
          ? "تظهر الألوان مباشرة باستخدام الكاميرا أو صورة/فيديو"
          : "Shades appear in real time via live camera or uploaded selfies/videos",
        isRTL
          ? "يمكن التبديل بين أنواع اللمسات مثل: غير لامع، لامع، لؤلؤي وغيرها"
          : "Users can toggle between finishes like matte, gloss, shimmer, and more",
      ],
      keyFeatures: [
        isRTL
          ? "محاكاة واقعية بدون تأخير"
          : "Live, lag-free lipstick simulation",
        isRTL
          ? "ستة انسجة وثلاث تصاميم للتطبيق"
          : "Six textures and 3 design applications",
        isRTL
          ? "مناسبة لكافة ألوان البشرة وأشكال الشفاه"
          : "Inclusive of all skin tones and lip shapes",
        isRTL
          ? "لا حاجة لتحميل تطبيق"
          : "No app required – fully browser-based",
      ],
    },
    {
      key: "plump",
      title: isRTL ? " تجربة نفخ الشفاه الافتراضية" : "Lip Plump VTO",
      subtitle: isRTL
        ? "عرض فوري لشكل الشفاه بعد التكبير"
        : "Preview fuller, more voluminous lips",
      description: isRTL
        ?" لا مزيد من التخمين. يمكن للمستخدمين الآن معاينة شفاه ممتلئة في الوقت الفعلي عن طريق المحاكاة"
        : "No more guessing how plumpers will look. This technology lets users visualize fuller lips by simulating",
      video: "/videos/lip-plump.mp4",
      link: "/hub/makeup/lip-suite/lip-plump",
      howItWorks: [
        isRTL
          ? "يقوم الذكاء الاصطناعي بتحليل شكل الشفاه وتطبيق تأثير التكبير بدقة"
          : "AI analyzes lip structure to apply a plumping effect",
        isRTL
          ? "تُمكِّن المستخدم من اختبار مظهر الشفاه الكامل بما يشمل اللون والحجم والتحديد"
          : "Users can enjoy a full lip makeover experience that layers color, definition, and volume",
        isRTL
          ? "تدعم الصور، الفيديوهات، أو الكاميرا المباشرة"
          : "Works with live camera, photo, or short video",
      ],
      keyFeatures: [
        isRTL
          ? "خيارات لتأثيرات امتلاء طبيعية أو درامية"
          : "Save and share functionality for social content",
        isRTL
          ? "أداء سريع دون تأخير"
          : "Compatible with glosses, balms, & plumper categories",
        isRTL
          ? "متوافقة مع منتجات مثل الملمعات، البلسم، أو المكبرات"
          : "Natural-to-dramatic fullness options",
        isRTL ? "إمكانية حفظ المظهر أو مشاركته" : "Save and share functionality for social content",
      ],
    },
    {
      key: "contour",
      title: isRTL ? " تجربة الكونتور الافتراضية  " : "Lip Contour VTO",
      subtitle: isRTL
        ? "رسم دقيق لحدود الشفاه وتحسين الإطلالة"
        : "Define the Edges. Complete the Look.",
      description: isRTL
        ? " تمكن هذه التقنية المستخدمين من تجربة محدد الشفاه الافتراضي الذي يتبع شكل الشفاه الطبيعي للحصول على لمسة ناعمة، جريئة، أو مثالية."
        : "Let users try virtual lip liners that follow their natural Lip shape perfectly, offering different finishes that enhance any lip color.",
      video: "/videos/lip-contour.mp4",
      link: "/hub/makeup/lip-suite/lip-contour",
      howItWorks: [
        isRTL
          ?  "يتعرف الذكاء الاصطناعي على حواف الشفاه بدقة"
          : "AI detects lip borders and contours in real time",
        isRTL
          ? "يتم تطبيق محدد الشفاه افتراضياً بمستوى احترافي"
          : "Virtual liners are applied with pixel-perfect accuracy",
        isRTL
          ? "يمكن تجربة ألوان وأشكال مختلفة بسهولة"
          : "Users can experiment with different shades and shapes",
      ],
      keyFeatures: [
        isRTL ? "تطبيق دقيق للمحدد" : "Hyper-accurate liner application",
        isRTL ? "خمس تصاميم تطبيق مختلفة" : "Realistic color blending and finish adaptation",
        isRTL ? "متجاوبة على جميع الأجهزة" : "Fully responsive across devices",
        isRTL
          ? "تعمل لجميع ألوان البشرة وأشكال الشفاه"
          : "Works for all lip shapes and skin tones",
      ],
    },
  ];

  return (
    <div className={`bg-nova-dark text-nova-text-light min-h-screen`}>
      <div className="absolute inset-0 h-full w-full">
        <NovaGatesNavbar dict={dict} locale={locale} />
      </div>
      <SuiteHero
        suiteName={dict.makeupSuites.lipSuite.suiteName}
        title={dict.makeupSuites.lipSuite.title}
        description={dict.makeupSuites.lipSuite.subtitle}
        video="/videos/lip hub.mp4"
        dict={dict}
        locale={locale}
      />
      <SuiteCarousel
        slidesProp={slides}
        title={dict.makeupSuites.lipSuite.carouselTitle}
        description={dict.makeupSuites.lipSuite.carouselDescription}
        dict={dict}
        locale={locale}
      />
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        items={[
          {
            title: isRTL ? "اكتشاف شامل" : "All-in-One Discovery",
            description: isRTL
              ? " العثور على منتجات الشفاه المثالية وتجربتها واعتمادها."
              : "Find, try, and love perfect lip products.",
            color: "#A44C58",
            position: "left",
          },
          {
            title: isRTL ? "زيادة المبيعات" : "Boosts Sale",
            description: isRTL
              ? "من خلال رفع التحويلات والتفاعل."
              : "Increases conversions and engagement.",
            color: "#7CF79D",
            position: "right",
          },
          {
            title: isRTL ? "تقليل الإرجاع" : "Fewer Returns",
            description: isRTL
              ? " معاينات واقعية لضمان الاختيار الصحيح."
              : "Realistic previews ensure the right choice.",
            color: "#F3B556",
            position: "left",
          },
          {
            title: isRTL ? " تعزيز محتوى المستخدم" : "Drives UGC",
            description: isRTL
              ? "محتوى قابل للمشاركة وجاهز للمؤثرين."
              : "Encourages shareable, influencer-ready content.",
            color: "#FF13CB",
            position: "right",
          },
          {
            title: isRTL ? "تكامل سهل" : "Easy Integration",
            description: isRTL
              ? "يعمل مع المواقع والتطبيقات والمرايا الذكية."
              : "Tracks trends and user behavior.",
            color: "#7CF79D",
            position: "left",
          }, 
          {
            title: isRTL ? "رؤى ذكية" : "Smart Insights",
            description: isRTL
              ? "تتبع الترندات= وسلوك المستخدم."
              : "Works with sites, apps, and smart mirrors.",
            color: "#62B5D1",
            position: "right",
          },
        ]}
      />
      <TechLaunchSection
        button={
          <>
            <GradientButton variant="gradient2" className="hidden sm:block">
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
            <GradientButton variant="gradient2" className="sm:hidden" fullWidth={true}>
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </GradientButton>
          </>
        }
        dict={dict}
        locale={locale}
        customBg="#040712"
      />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default LipSuitePageClient;
