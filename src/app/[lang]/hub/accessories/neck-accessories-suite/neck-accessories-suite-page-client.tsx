"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface NeckAccessoriesSuitePageClientProps {
  dict: {
    faceAccessoriesSuite: {
      title: string;
      subtitle: string;
      suiteName: string;
      carousel?: {
        title?: string;
        description?: string;
        slides?: Array<{
          key: string;
          title: string;
          subtitle?: string;
          description: string;
          image?: string;
          link?: string;
        }>;
        buttons?: {
          explore?: string;
          details?: string;
        };
      };
    };
    suiteReadyToLaunch?: {
      title?: string;
      subtitle?: string;
      description?: string;
      webPlatforms?: string;
      mobilePlatforms?: string;
      getWebSDK?: string;
      getMobileSDK?: string;
    };
  };
  locale: string;
}

const NeckAccessoriesSuitePageClient = ({
  dict,
  locale,
}: NeckAccessoriesSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const slides: SuiteCarouselSlide[] = [
    {
      key: "necklaces",
      title: isRTL ? "تجربة القلائد الافتراضية" : "Necklaces VTO",
      subtitle: isRTL
        ? "تكيف واقعي مع كل تصميم"
        : "The final touch that completes the look.",
      description: isRTL
        ? "تمكن هذه التقنية المستخدم من تجربة أنواع متعددة من القلائد، من الكلاسيكية إلى العصرية، مع محاكاة واقعية لتناسب التصميم واللون مع شكل العنق."
        : "This experience enables users to try on a variety of necklace styles with realistic rendering that adapts to neck length, design, and color, ensuring perfect harmony with face shape and neckline.",
      video: "/videos/neck-necklace.mp4",
      link: "/hub/accessories/neck-accessories-suite/necklaces",
      keyFeatures: isRTL
        ? [
            "محاكاة واقعية لتصميم القلادة",
            "تفاعل فوري عبر الكاميرا أو الوسائط المرفوعة",
            "دعم لأنواع متعددة من القلادات والخامات",
          ]
        : [
            "Ultra-realistic simulation of necklace fit and style",
            "Supports a wide range of materials and necklace types",
          ],
      howItWorks: isRTL
        ? [
            "تحليل شكل الرقبة والكتفين باستخدام الذكاء الاصطناعي",
            "عرض القلادة بتقنية ثلاثية الأبعاد على الجسم بدقة",
            "التبديل السريع بين أنماط وأطوال متعددة",
          ]
        : [
            "AI scans the neck and shoulders for accurate placement",
            "Necklace appears in 3D directly on the user’s body",
            "Instant switching between designs, and styles",
          ],
    },

    {
      key: "pendants",
      title: isRTL ? "تجربة العقود الافتراضية" : "Pendants VTO",
      subtitle: isRTL
        ? "القطعة التي تكمل إطلالتك"
        : "Effortless elegance, down to the last detail.",
      description: isRTL
        ? "تتيح هذه التقنية للمستخدم تجربة العقود المتدلية، ورؤية مدى تناسقها مع فتحة الرقبة ونوع الملابس، بدقة عالية."
        : "This virtual try-on allows users to experience how pendants complement their neckline and outfit, with precision placement and realistic motion.",
      video: "/videos/neck-chokers.mp4",
      link: "/hub/accessories/neck-accessories-suite/pendants",
      keyFeatures: isRTL
        ? [
            "تجربة غامرة ومخصصة",
            "دعم كامل للتبديل بين الأشكال والخامات",
            "لا حاجة لتحميل تطبيق",
          ]
        : [
            "Immersive and personalized experience",
            "Real-time interaction via camera or image",
            "No app download required",
          ],
      howItWorks: isRTL
        ? [
            "تمييز محيط الرقبة وموقع العقد باستخدام الذكاء الاصطناعي",
            "عرض الحركة الطبيعية للعقد عند التحرك أو تغيير الزاوية",
            "اختيار من بين أشكال متنوعة بسهولة",
          ]
        : [
            "AI detects neck shape and pendant drop point",
            "Natural motion is rendered as the user moves or adjusts the view",
            "Easily switch between pendant styles",
          ],
    },

    {
      key: "chokers",
      title: isRTL ? "تجربة أطواق الرقبة الافتراضية" : "Chokers VTO",
      subtitle: isRTL
        ? "ملاءمة طبيعية تتكيف معك"
        : "A bold statement, with a refined finish.",
      description: isRTL
        ? "تمنح هذه التجربة للمستخدم القدرة على تجربة أطواق الرقبة (التشوكر) المختلفة، مع توافق تام مع شكل العنق وتناسق مع تسريحة الشعر والملابس."
        : "This feature lets users try on chokers of all kinds, with a natural fit that aligns perfectly with the neck shape.",
      video: "/videos/neck-chokers.mp4",
      link: "/hub/accessories/neck-accessories-suite/chokers",
      keyFeatures: isRTL
        ? [
            "محاكاة واقعية لإحساس أطواق الرقبة",
            "أداء سريع دون تأخير",
            "تدعم جميع أشكال وأحجام الرقبة",
          ]
        : [
            "True-to-life feel and fit",
            "Fast, seamless performance",
            "Supports all neck types and accessory variations",
          ],
      howItWorks: isRTL
        ? [
            "تتعرف التقنية على محيط العنق بدقة",
            "عرض فوري لأطواق الرقبة بشكل ثلاثي الأبعاد",
            "تغيير فوري بين الأنواع والموديلات",
          ]
        : [
            "AI accurately identifies neck dimensions",
            "Real-time 3D choker placement",
            "Instantly toggle between different styles and finishes",
          ],
    },

    {
      key: "scarves",
      title: isRTL ? "تجربة الأوشحة الافتراضية" : "Scarves VTO",
      subtitle: isRTL
        ? "أناقة دافئة في كل موسم"
        : "Seasonal style, always on point.",
      description: isRTL
        ? "تسمح هذه التقنية للمستخدم بتجربة أنواع متعددة من الأوشحة مع رؤية واضحة لتأثيرها على الإطلالة العامة."
        : "Let users virtually explore a range of scarves in various styles, with realistic motion and fabric behavior.",
      video: "/videos/neck-necklace.mp4",
      link: "/hub/accessories/neck-accessories-suite/scarves",
      keyFeatures: isRTL
        ? [
            "دعم لأنواع متعددة من الأوشحة والخامات",
            "واقعية عالية لتفاعل الوشاح مع الحركة",
            "إمكانية التبديل بسهولة بين الأشكال والخامات",
          ]
        : [
            "Wide variety of scarf types and materials",
            "Dynamic interaction that responds to motion",
            "Real-time experience via camera or image",
          ],
      howItWorks: isRTL
        ? [
            "يتعرف الذكاء الاصطناعي على العنق والكتفين لتنسيق مثالي",
            "عرض فوري للحركة الطبيعية للوشاح",
            "التبديل بين أنماط الطي والربط المختلفة",
          ]
        : [
            "AI maps the neck and shoulders for seamless placement",
            "Realistic movement and flow of the scarf with each gesture",
            "Easy switching between styles",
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
      <SuiteHero
        video="/videos/neck-accessories-suites.mp4"
        dict={dict}
        locale={locale}
        suiteName={isRTL ? "إكسسوارات الرقبة" : "Neck Accessories"}
        title={
          isRTL
            ? "تفاصيل أنيقة ترتقي بالمظهر"
            : "Elegant details that elevate the look, brought to life through immersive virtual try-on."
        }
        description={
          isRTL
            ? "تجربة افتراضية غامرة تتيح للعملاء استعراض القلائد، العقود، أطواق الرقبة والأوشحة بشكل واقعي ومباشر، عبر الكاميرا أو الوسائط المرفوعة, دون الحاجة لتجربة فعلية أو زيارة المتجر."
            : "Elegant finishing touches made simple. the neck accessories suite lets customers try necklaces, pendants, chokers, and scarves virtually, without physical trials or store visits."
        }
      />
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL
            ? "لمسات نهائية أنيقة بأسلوب ذكي"
            : "Elegant finishing touches made smart"
        }
        description={
          isRTL
            ? "  كل ما يحتاجه عملائك لاستعراض إكسسوارات الرقبة بدقة وواقعية في منصة رقمية سلسة"
            : "A personalized, confidence-boosting journey that makes purchase decisions faster and easier"
        }
      />
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "لماذا يعتبر جناح إكسسوارات الرقبة مثالي لعلامتك التجارية؟"
            : "Neck Accessories Suite Empowers Modern Brands"
        }
        items={[
          {
            title: isRTL ? "توفير الوقت والتكلفة" : "Save Time & Cost",
            description: isRTL
              ? "استبدال التجارب المادية بمعاينات رقمية"
              : "Replaces physical trials with digital previews.", //
            color: "#A44C58",
          },
          {
            title: isRTL ? "تعزيز المبيعات" : "Boosts Sales",
            description: isRTL
              ? "زيادة التحويلات والتفاعل."
              : "Increases conversions and engagement.", //
            color: "#D67C4E",
          },
          {
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "العرض الواقعي يساعد في ضمان الأسلوب والمقاس الصحيح."
              : "True-to-life rendering helps ensure the right style and fit.", //
            color: "#F3B556",
          },
          {
            title: isRTL ? "تفاعل أعلى" : "Higher Engagement",
            description: isRTL
              ? "تشجع المتسوقين على استكشاف المزيد من الأنماط والمجموعات."
              : "Encourages shoppers to explore more styles and combinations.", //
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "مخصصة" : "Personalized",
            description: isRTL
              ? "تتيح للعملاء تجربة الإكسسوارات على أنفسهم في الوقت الفعلي."
              : "Lets customers try accessories on themselves in real time.", //
            color: "#7CF79D",
          },
          {
            title: isRTL ? "سهولة التكامل" : "Easy Integration",
            description: isRTL
              ? "تعمل مع المواقع، التطبيقات، والمرايا الذكية."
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

export default NeckAccessoriesSuitePageClient;
