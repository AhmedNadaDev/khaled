"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface AccessoriesMixMatchPageClientProps {
  dict: any;
  locale: string;
}

const AccessoriesMixMatchPageClient = ({
  dict,
  locale,
}: AccessoriesMixMatchPageClientProps) => {
  const isRTL = locale === "ar";

  // Data from screenshots mapped to carousel slides
  const slides: SuiteCarouselSlide[] = [
    {
      key: "accessories-mix-match",
      title: isRTL ? "جناح مزج الإكسسوارات" : "Accessories Mix'n'Match Suite", //
      subtitle: isRTL ? "مزج وتنسيق سلس" : "Seamless mix & match",
      description: isRTL
        ? "المزج بين تجارب الإكسسوارات المختلفة، من أغطية الرأس إلى الخواتم"
        : "Mix between different accessory try-ons, from headwear to rings", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/mix-match/accessories-suite",
      keyFeatures: isRTL
        ? [
            "مجموعة واسعة من الأدوات الافتراضية للاختيار من بينها",
            "مزج وتنسيق سلس لتصميم مظاهر كاملة في تجربة واحدة",
            "تفاعل في الوقت الفعلي",
          ]
        : [
            "Wide variety of virtual tools to choose from", //
            "Seamless mix & match to style full looks in one experience", //
            "Real-time interaction",
          ],
      howItWorks: isRTL
        ? [
            "اختر فئات متعددة (قبعات، نظارات، أقراط)",
            "شاهد كل شيء معاً على الكاميرا المباشرة",
            "قم بالتبديل والمبادلة فوراً للعثور على المظهر المثالي",
          ]
        : [
            "Select multiple categories (hats, glasses, earrings)",
            "See everything combined on live camera",
            "Switch and swap instantly to find the perfect look",
          ],
    },
    {
      key: "head-accessories",
      title: isRTL ? "جناح إكسسوارات الرأس" : "Head Accessories", //
      subtitle: isRTL
        ? "اللمسة النهائية المثالية"
        : "The perfect finishing touch", //
      description: isRTL
        ? "امنح المستخدمين إمكانية تجربة الإكسسوارات التي تُظهر الشخصية من أول نظرة."
        : "Give your users the power to explore the perfect finishing touch to any look with smart virtual try-on.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/accessories/head-accessories-suite",
      keyFeatures: isRTL
        ? [
            "تجربة التيجان الافتراضية",
            "تجربة التيجان الملكية",
            "تجربة القبعات الافتراضية",
            "تجربة الكابات الافتراضية",
            "تجربة أربطة الرأس الافتراضية",
          ]
        : [
            "Virtual Tiara Try-On", //
            "Virtual Hat Try-On", //
            "Virtual Headband Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "تتبع دقيق للرأس يضمن بقاء الإكسسوارات في مكانها",
            "تعديل الحجم والموضع تلقائياً",
            "عرض واقعي للمواد والأنسجة",
          ]
        : [
            "Precise head tracking ensures accessories stay in place",
            "Auto-adjusts size and position",
            "Realistic rendering of materials and textures",
          ],
    },
    {
      key: "face-accessories",
      title: isRTL ? "جناح إكسسوارات الوجه" : "Face Accessories", //
      subtitle: isRTL ? "واقعية لا تضاهى" : "High realism",
      description: isRTL
        ? "امنح عملائك فرصة لتجربة النظارات الشمسية والطبية، أو الأقراط المناسبة لكل إطلالة  في تجربة واقعية دقيقة."
        : "Let users try on sunglasses, eyeglasses, or earrings in high realism, matching their face shape and style instantly.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/accessories/face-accessories-suite",
      keyFeatures: isRTL
        ? [
            "تجربة النظارات الشمسية الافتراضية",
            "تجربة النظارات الطبية الافتراضية",
            "تجربة الأقراط الافتراضية",
          ]
        : [
            "Virtual Earrings Try-On", //
            "Virtual Glasses Try-On", //
            "Virtual Sunglasses Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "يكتشف ملامح الوجه لوضع الأقراط والنظارات بدقة",
            "تفاعل لحظى مع حركة الجسم",
            "انعكاسات وعدسات واقعية للنظارات",
          ]
        : [
            "Detects facial features for accurate earring and eyewear placement",
            "Handles occlusion correctly (e.g. hair over ears)",
            "Realistic reflections and lenses for eyewear",
          ],
    },
    {
      key: "neck-accessories",
      title: isRTL ? "جناح إكسسوارات الرقبة" : "Neck Accessories", //
      subtitle: isRTL
        ? "تجربة افتراضية غامرة"
        : "Fully immersive virtual try-on", //
      description: isRTL
        ? "تجربة افتراضية واقعية للسلاسل، القلادات، التشوكرز، والأوشحة."
        : "A fully immersive virtual try-on experience for necklaces, pendants, chokers, and scarves.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/accessories/neck-accessories-suite",
      keyFeatures: isRTL
        ? [
            "تجربة القلائد الافتراضية",
            "تجربة العقود الافتراضية",
            "تجربة التشوكرز الافتراضية",
            "تجربة الأوشحة الافتراضية",
          ]
        : [
            "Virtual Necklace Try-On", //
            "Virtual Pendant Try-On", //
            "Virtual Choker Try-On", //
            "Virtual Scarf Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "تتبع الرقبة والصدر لمحاكاة سقوط القلائد بشكل طبيعي",
            "محاكاة واقعية القماش للأوشحة",
            "التبديل بين التصميمات والأنماط في الوقت الفعلي",
          ]
        : [
            "Neck and chest tracking to simulate necklace drape naturally",
            "Cloth physics for scarves",
            "Adjust length and style in real-time",
          ],
    },
    {
      key: "hand-accessories",
      title: isRTL ? "جناح اكسسوارات اليد" : "Hand Accessories", //
      subtitle: isRTL ? "مظهر مكتمل بسلاسة" : "Complete their look",
      description: isRTL
        ? "من خلال تجربة افتراضية واقعية، يمكن للمستخدم تجربة جميع أنواع الإكسسوارات التي تزيّن المعصم واليد."
        : "Give your users the power to complete their look with interactive virtual try-ons designed for hands and wrists.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/accessories/hand-accessories-suite",
      keyFeatures: isRTL
        ? [
            "تجربة الساعات الافتراضية",
            "تجربة الأساور الافتراضية",
            "تجربة الأساور الدائرية (البانجل) الافتراضية",
            "تجربة الخواتم الافتراضية",
          ]
        : [
            "Virtual Watches Try-On", //
            "Virtual Bracelets Try-On", //
            "Virtual Bangles Try-On", //
            "Virtual Rings Try-On", //
          ],
      howItWorks: isRTL
        ? [
            "تتبع اليد والمعصم والأصابع بدقة عالية",
            "دعم لليدين معاً أو يد واحدة",
            "تغيير الحجم تلقائياً ليناسب حجم اليد المكتشف",
          ]
        : [
            "High-precision hand, wrist, and finger tracking",
            "Supports both hands or single hand",
            "Auto-resizing to fit detected hand scale",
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
        video="/videos/mix&match/acc.mp4"
        dict={dict}
        locale={locale}
        suiteName={
          isRTL ? "مزج وتنسيق الإكسسوارات" : "Accessories Mix'n'Match"
        } //
        title={
          isRTL
            ? "مظهر كامل، مصنوع في تجربة ذكية واحدة"
            : "A Complete Look, Crafted In One Smart Experience" //
        }
        description={
          isRTL
            ? "حول تسوق الإكسسوارات الرقمي إلى تجربة تفاعلية وشخصية. تتيح مجموعة مزج وتنسيق للاكسسوارات للمستخدمين تجربة ودمج عدة إكسسوارات في منصة واحدة، لبناء إطلالتهم الكاملة فوراً، دون الحاجة للتجربة الفعلية أو الزيارات المتجر."
            : "Turn Digital Accessory Shopping Into An Interactive, Personalized Experience. Accessories Mix'n'Match Suite Lets Customers Try And Combine Multiple Accessories At Once, Building Their Full Look Instantly Without Physical Trials Or Store Visits" //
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
            ? "كل ما يحتاجه عملائك لاستعراض مظهرهم الكامل في منصة رقمية واحدة سلسة."
            : "Allow your customers to preview their complete look in one seamless digital platform." //
        }
      />

      {/* Benefits / SuiteLines Section */}
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png" // Placeholder
        title={
          isRTL
            ? "كيف يفيد جناح مزج وتنسيق الإكسسوارات علامتك التجارية؟"
            : "Accessories Mix'n'Match Suite Empowers Modern Beauty Brands" //
        }
        items={[
          {
            title: isRTL ? "دمج الإكسسوارات" : "Combine Accessories", //
            description: isRTL
              ? "معاينة متعددة للعناصر فورياً"
              : "allow customers to mix, match, & preview multiple items together.", //
            color: "#A44C58",
          },
          {
            title: isRTL ? "تعزيز الثقة" : "Boosts Sales", //
            description: isRTL
              ? "إطلالات شخصية وواقعية"
              : "by offering customers true-to-life previews.", //
            color: "#D67C4E",
          },
          {
            title: isRTL ? "تقليل المرتجعات" : "Fewer Returns", //
            description: isRTL
              ? "شراء صحيح من أول مرة"
              : "realistic previews help customers buy right.", //
            color: "#F3B556",
          },
          {
            title: isRTL ? "مثالي للمؤثرين والمحتوى القابل للشراء" : "Drives UGC", //
            description: isRTL
              ? "حوّل الإلهام إلى تجربة تسوق تفاعلية فوراً"
              : "encourages shareable, influencer-ready content.", //
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "زيادة التفاعل" : "Deeper Interaction", //
            description: isRTL
              ? "جلسات أطول وتجربة تفاعلية"
              : "keep shoppers exploring and engaging for longer.", //
            color: "#7CF79D",
          },
          {
            title: isRTL ? "متعدد المنصات" : "Easy Integration", //
            description: isRTL
              ? "يعمل على الويب، التطبيق، وشاشات المتاجر"
              : "works with sites, apps, and smart mirrors.", //
            color: "#62B5D1",
          },
        ]}
      />

      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default AccessoriesMixMatchPageClient;
