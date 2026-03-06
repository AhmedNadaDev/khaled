"use client";

import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface MakeupAccessoriesMixMatchPageClientProps {
  dict: any;
  locale: string;
}

const MakeupAccessoriesMixMatchPageClient = ({
  dict,
  locale,
}: MakeupAccessoriesMixMatchPageClientProps) => {
  const isRTL = locale === "ar";

  // Data extracted from image_c2b0a9.png (Makeup Hub) and image_c2b0ab.png (Accessories Hub)
  const slides: SuiteCarouselSlide[] = [
    {
      key: "makeup-hub",
      title: isRTL ? "مركز المكياج" : "Makeup Hub", //
      subtitle: isRTL ? "كل ما تحتاجه لإطلالة مكياج متكاملة... بتجربة واحدة." : "Virtual Beauty, Unified", //
      description: isRTL
        ? " من الشفاه إلى العيون والوجه، يمكن للمستخدم تجربة كل منتجات المكياج افتراضيًا."
        : "Everything you need for a complete makeup look, in one seamless experience.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/makeup",
      // Mapping the "Include following categories" list to keyFeatures
      keyFeatures: isRTL
        ? [
            "جناح الشفاه: (أحمر الشفاه - محدد الشفاه - مكبر الشفاه)",
            "جناح الوجه: (كريم الأساس - الكونسيلر - الكونتور - احمر الخدود - الهايلايتر - البرونزر)",
            "جناح العيون: (ظلال العيون - الآيلاينر - الحواجب  - الماسكارا - الرموش الصناعية)",
          ]
        : [
            "Lips Suite (Lip Shade VTO, Lip Contour VTO, Lip Plump VTO)", //
            "Eyes Suite (Eyebrow VTO, Eyeshadow VTO, Eyeliner VTO, Mascara VTO, Lashes VTO)", //
            "Face Suite (Foundation VTO, Concealer VTO, Blusher VTO, Contour VTO, Highlighter VTO, Bronzer VTO)", //
          ],
      howItWorks: isRTL
        ? [
            "تطبيق كامل للوجه في الوقت الفعلي",
            "مزج وتنسيق المنتجات بسلاسة",
            "دقة عالية في التعرف على الملامح",
          ]
        : [
            "Full-face application in real-time",
            "Seamlessly mix and match products",
            "High-precision feature detection",
          ],
    },
    {
      key: "accessories-hub",
      title: isRTL ? "مركز الإكسسوارات" : "Accessories Hub", //
      subtitle: isRTL ? "أضف لمسة فاخرة تكمل الإطلالة." : "Add a luxurious touch",
      description: isRTL
        ? "كل فئة من الإكسسوارات مدعومة بتجربة افتراضية واقعية وتفاعلية."
        : "Add a luxurious touch that completes the look.", //
      video: "/videos/mix-match-hero.mp4",
      link: "/hub/accessories",
      // Mapping the "Include following categories" list to keyFeatures
      keyFeatures: isRTL
        ? [
            "جناح إكسسوارات الرأس: ربطات الرأس - القبعات - الكابات - التيجان - التيجان الملكية",
            "اكسسوارات الوجه: النظارات الشمسية - النظارات الطبية الافتراضية - الأقراط",
            "اكسسوارات الرقبة: القلائد - العقود - أطواق الرقبة - الأوشحة",
            "إكسسوارات اليد: الساعات - الأساور - الأساور الدائرية - الخواتم",
          ]
        : [
            "Head Accessories Suite (Headbands VTO, Hats VTO, Tiaras VTO)", //
            "Face Accessories Suite (Sunglasses VTO, Glasses VTO, Earrings Try on)", //
            "Neck Accessories Suite (Necklaces VTO, Pendants VTO, Chokers VTO, Scarves VTO)", //
            "Hand Accessories Suite (Watches VTO, Bracelets VTO, Bangles VTO, Rings VTO)", //
          ],
      howItWorks: isRTL
        ? [
            "تتبع متعدد لنقاط الجسم (رأس، وجه، رقبة، يد)",
            "عرض ثلاثي الأبعاد واقعي للمواد",
            "تجربة تفاعلية وسريعة الاستجابة",
          ]
        : [
            "Multi-point body tracking (Head, Face, Neck, Hand)",
            "Realistic 3D material rendering",
            "Interactive and responsive experience",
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
        video="/videos/mix&match/makeup&acc.mp4"
        dict={dict}
        locale={locale}
        suiteName={
          isRTL ? "مزج وتنسيق الإكسسوارات والمكياج" : "Makeup & Accessories" //
        }
        title={
          isRTL
            ? "إطلالة مثالية تجمع الجمال والأناقة، في تجربة افتراضية واحدة."
            : "Combine Beauty And Elegance, In One Virtual Experience" //
        }
        description={
          isRTL
            ? "امنح عملائك الفرصة لتصميم مظهرهم الكامل من خلال دمج تقنيات المكياج والإكسسوارات في نفس اللحظة في تجربة افتراضية ذكية، تفاعلية، وواقعية، تعمل على أي جهاز دون الحاجة إلى أدوات أو تطبيقات."
            : "Give your customers the chance to design their complete look by mixing makeup and accessories techniques at the same moment. All in a smart, interactive, and realistic virtual experience that works on any device without the need for tools or apps" //
        }
      />

      {/* Carousel Section */}
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={slides}
        title={
          isRTL ? "تجربة جمال افتراضية موحدة" : "Virtual Beauty, Unified" //
        }
        description={
          isRTL
            ? "كل ما يحتاجه عملائك لاستكشاف المكياج، الإكسسوارات في تجربة رقمية سلسة واحدة."
            : "All your customers need to explore makeup, accessories, hair, lenses, and nails in one seamless digital experience" //
        }
      />

      {/* Benefits / SuiteLines Section */}
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "كيف يفيد جناح مزج وتنسيق الإكسسوارات والمكياج علامتك التجارية؟"
            : "Makeup & Accessories Mix'n'Match Suite Empowers Modern Brands" //
        }
        items={[
          {
            title: isRTL ? "تجربة تسوّق ذكية تدمج بين المكياج والإكسسوارات" : "Unified Experience", //
            description: isRTL
              ? "اسمح للمتسوقين بتصميم إطلالات متكاملة من خلال تجربة افتراضية تفاعلية."
              : "Mix and match products for a personalized style.", //
            color: "#A44C58",
          },
          {
            title: isRTL ? "زيادة التفاعل ومدة الجلسة على المنصة" : "Increases Engagement", //
            description: isRTL
              ? "شجّع عملاءك على استكشاف كتالوج منتجاتك بشكل أعمق."
              : "Encourage deeper exploration of your catalog.", //
            color: "#D67C4E",
          },
          {
            title: isRTL ? "تقليل التردد والإرجاعات بفضل تجربة افتراضية متكاملة" : "Fewer Returns", //
            description: isRTL
              ? "المعاينات الواقعية تبني الثقة قبل الشراء."
              : "Realistic previews build trust before purchase.", //
            color: "#F3B556",
          },
          {
            title: isRTL ? "دفع المحتوى الذي ينشئه المستخدم" : "Drives UGC", //
            description: isRTL
              ? "تشجع المحتوى القابل للمشاركة والجاهز للمؤثرين."
              : "Encourages shareable, influencer-ready content.", //
            color: "#F7EC6F",
          },
          {
            title: isRTL ? "متوافق مع جميع الأجهزة والمواقع والتطبيقات" : "Easy Integration", //
            description: isRTL
              ? "يعمل أينما كان عملائك يتسوّقون."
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

export default MakeupAccessoriesMixMatchPageClient;
