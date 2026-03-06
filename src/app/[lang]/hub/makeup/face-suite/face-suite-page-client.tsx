"use client";

import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import SuiteCarousel, {
  type SuiteCarouselSlide,
} from "@/components/templates/suite-carousel";
import SuiteHero from "@/components/templates/suite-hero";
import SuiteLines from "@/components/templates/suite-lines";
import TechLaunchSection from "@/components/templates/tech-launch-section";

interface FaceSuitePageClientProps {
  dict: {
    makeupSuites: {
      faceSuite: {
        title: string;
        subtitle: string;
        suiteName: string;
        carouselTitle: string;
        carouselDescription: string;
        slides?: Array<{
          key: string;
          title: string;
          subtitle: string;
          description: string;
        }>;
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

const FaceSuitePageClient = ({ dict, locale }: FaceSuitePageClientProps) => {
  const isRTL = locale === "ar";

  const suite: SuiteCarouselSlide[] = [
    {
      key: "foundation",
      title: isRTL ? "تجربة كريم الأساس الافتراضية" : "Foundation VTO",
      subtitle: isRTL
        ? "ساعد عملائك على العثور على الدرجة واللمسة النهائية المثالية بثقة"
        : "Find the perfect base every time",
      description: isRTL
        ? "تتيح تجربة كريم الأساس الافتراضية تطبيقاً واقعيًا يتكيف مع لون البشرة وملمسها."
        : "Introduce accurate virtual application that adapts to skin tone and texture.",
      video: "/videos/face-foundation.mp4",
      link: "/hub/makeup/face-suite/foundation",
      keyFeatures: isRTL
        ? [
            "محاكاة تغطية واقعية",
            "يدعم جناح واسعة من درجات الألوان وتدرجاتها",
            "يشمل جميع أنواع البشرة وظروف الإضاءة",
          ]
        : [
            "True-to-life coverage simulation",
            "Supports a wide range of tones and undertones",
            "Inclusive of all skin types and lighting environments",
          ],
      howItWorks: isRTL
        ? [
            "يقوم الذكاء الاصطناعي برسم خريطة للوجه ولون البشرة لمحاكاة تطبيق كريم الأساس",
            "يمكن للمستخدمين معاينة لمسات نهائية مختلفة",
            "تعمل التجربة عبر الكاميرا أو الوسائط المرفوعة",
          ]
        : [
            "AI maps facial skin and tone to simulate foundation application",
            "Users can preview different finishes",
            "Try-on works live via camera or uploaded images/videos",
          ],
    },
    {
      key: "concealer",
      title: isRTL ? "تجربة الكونسيلر الافتراضية" : "Concealer VTO",
      subtitle: isRTL ? "إخف كل العيوب فوراً" : "Erase imperfections instantly",
      description: isRTL
        ? "اسمح للعملاء بتجربة الكونسيلر الذي يناسب لون بشرتهم ويستهدف مناطق محددة"
        : "Let customers try on concealers that match their tone and target specific zones",
      video: "/videos/face-concelar.mp4",
      link: "/hub/makeup/face-suite/concealer",
      keyFeatures: isRTL
        ? [
            "معاينة لتصحيح عيوب المناطق المستهدفة",
            "عرض لمسة نهائية طبيعية",
            "يعمل عبر الكاميرا أو الصور والفيديو القصير",
          ]
        : [
            "Targeted spot correction preview",
            "Natural finish rendering",
            "Works with camera, photo, or short video",
          ],
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي المناطق المستهدفة (الهالات، الاحمرار، البقع)",
            "يطبق الكونسيلر افتراضياً بدقة مع مزج طبيعي",
            "يمكن للمستخدمين مقارنة الدرجات",
          ]
        : [
            "AI identifies key concern zones (dark circles, redness, blemishes)",
            "Applies virtual concealer with precision and natural blending",
            "Users can compare shades",
          ],
    },
    {
      key: "blusher",
      title: isRTL ? "تجربة أحمر الخدود الافتراضية" : "Blusher VTO",
      subtitle: isRTL
        ? "أضف تورداً طبيعياً على طريقتك"
        : "Add a healthy flush your way",
      description: isRTL
        ? "اسمح للعملاء بمعاينة درجات أحمر الخدود التي تعزز إشراقة بشرتهم، من الوردي الناعم إلى الدرجات الجريئة"
        : "Allow customers to preview blush tones that enhance their complexion",
      video: "/videos/face-blusher.mp4",
      link: "/hub/makeup/face-suite/blusher",
      keyFeatures: isRTL
        ? [
            "درجات متعددة وأنماط تطبيق متنوعة",
            "يعمل على جميع ألوان البشرة وأشكال الوجه",
            "لا حاجة إلى تطبيق، يعمل من خلال المتصفح",
          ]
        : [
            "Multiple shades and application styles",
            "Works across all skin tones and facial types",
            "No app needed, browser-based",
          ],
      howItWorks: isRTL
        ? [
            "يكتشف الذكاء الاصطناعي موضع الخدين ويطبق اللون بتدرج ديناميكي",
            "مع امكانية تجربة أنماطاً مختلفة، من ناعم إلى جرئ",
            "يمكن للمستخدمين مقارنة الدرجات",
          ]
        : [
            "AI detects cheek placement and applies blush with dynamic blending",
            "Try different styles, from soft to bold",
            "Users can compare shades",
          ],
    },
    {
      key: "contour",
      title: isRTL ? "تجربة الكونتور الافتراضية" : "Contour VTO",
      subtitle: isRTL
        ? "ساعد عملائك على إبراز ملامحهم كالمحترفين"
        : "Sculpt & define like a pro",
      description: isRTL
        ? "أبرز أجمل زوايا وجه العملاء من خلال كونتور افتراضي يضيف العمق والأبعاد حيث يلزم."
        : "Bring out the user’s best angles with virtual contouring that adds depth and dimension exactly where it’s needed",
      video: "/videos/face-contour.mp4",
      link: "/hub/makeup/face-suite/contour",
      keyFeatures: isRTL
        ? [
            "محاكاة دقيقة للضوء والظل",
            "لمسات نهائية متعددة للكونتور",
            "متوافق مع جميع أشكال الوجه",
          ]
        : [
            "Accurate light/shadow simulation",
            "Multiple contour finishes",
            "Compatible with all facial shapes",
          ],
      howItWorks: isRTL
        ? [
            "يحلل الذكاء الاصطناعي بنية الوجه ويطبق الكونتور على عظم الخد، الفك، والأنف",
            "درجات وتدرجات مزج قابلة للتعديل",
            "مقارنة فورية للمظهر جنباً إلى جنب",
          ]
        : [
            "AI analyzes facial structure and applies contour along cheekbones, jawline, and nose",
            "Adjustable shades and blending styles",
            "Instant side-by-side look comparison",
          ],
    },
    {
      key: "highlighter",
      title: isRTL ? "تجربة الهايلايتر الافتراضية" : "Highlighter VTO",
      subtitle: isRTL ? "أضئ كل إطلالة بتألق مثالى" : "Light up every look",
      description: isRTL
        ? "اعرض للعملاء كيف تعكس درجات الهايلايتر المختلفة وتتألق على بشرتهم."
        : "Showcase how different highlighters reflect and shimmer on the skin in real time.",
      video: "/videos/face-highliter.mp4",
      link: "/hub/makeup/face-suite/highlighter",
      keyFeatures: isRTL
        ? [
            "محاكاة واقعية للتوهج تحت إضاءة مختلفة",
            "يدعم الدرجات الباردة والدافئة والمحايدة",
            "لا حاجة إلى تطبيق، يعمل عبر المتصفح",
          ]
        : [
            "Realistic glow simulation under various lighting",
            "Supports cool, warm, and neutral tones",
            "No app needed, browser-based",
          ],
      howItWorks: isRTL
        ? [
            "يطبق الذكاء الاصطناعي الهايلايتر على النقاط العالية في الوجه: عظم الخد، عظمة الحاجب، الأنف، قوس الشفاه",
            "يمكن للمستخدمين تجربة لمسات نهائية متعددة",
          ]
        : [
            "AI applies virtual highlighter on high points of the face: cheekbones, brow bone, nose, cupid’s bow",
            "Users can try multiple finishes",
          ],
    },
    {
      key: "bronzer",
      title: isRTL ? "تجربة البرونزر الافتراضية" : "Bronzer VTO",
      subtitle: isRTL
        ? "احصل على لمسة مشمسة في أي وقت"
        : "Get that sun-kissed finish anytime",
      description: isRTL
        ? "اسمح للمستخدمين باستكشاف درجات البرونزر وأماكن وضعه لإضفاء الدفء على ملامح الوجه وتعزيز الأبعاد."
        : "Explore bronzer shades and placements to warm up their complexion",
      video: "/videos/face-bronzer.mp4",
      link: "/hub/makeup/face-suite/bronzer",
      keyFeatures: isRTL
        ? [
            "تأثيرات مختلفة من طبيعية إلى دراماتيكية",
            "مناسب لجميع ألوان البشرة",
            "مقارنة فورية بين المظهر قبل وبعد",
          ]
        : [
            "Natural to dramatic bronzing effects",
            "Works for all skin tones",
            "Instant side-by-side look comparison",
          ],
      howItWorks: isRTL
        ? [
            "يحدد الذكاء الاصطناعي أفضل مناطق وضع البرونزر حسب شكل الوجه",
            "عرض لتوهج طبيعي، إشراقة منحوتة، أو سُمرة خفيفة",
            "تجربة تفاعلية كاملة تعتمد على الكاميرا",
          ]
        : [
            "AI determines best bronzer zones for each user’s face",
            "Preview natural warmth, sculpted glow, or tanned radiance",
            "Fully interactive camera-based experience",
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
        suiteName={dict.makeupSuites.faceSuite.suiteName}
        title={dict.makeupSuites.faceSuite.title}
        description={dict.makeupSuites.faceSuite.subtitle}
        video="/videos/face-blusher.mp4"
        image="/images/img-container.jpg"
        showMedia
        dict={dict}
        locale={locale}
      />
      <SuiteCarousel
        dict={dict}
        locale={locale}
        slidesProp={suite}
        title={dict.makeupSuites.faceSuite.carouselTitle}
        description={dict.makeupSuites.faceSuite.carouselDescription}
      />
      <SuiteLines
        dict={dict}
        imageSrc="/images/face2.png"
        title={
          isRTL
            ? "لماذا يعد جناح الوجه مثالي لعلامات الجمال الحديثة؟"
            : "Face Suite Empowers Modern Beauty Brands"
        }
        items={[
          {
            title: isRTL ? "اكتشاف شامل" : "All-in-One Discovery",
            description: isRTL
              ? "اكتشف، جرب، واعثر على المنتجات المثالية في مكان واحد"
              : "Explore, try, and find perfect products in one place",
            color: "#A44C58",
            position: "left",
          },
          {
            title: isRTL ? "يعزز المبيعات" : "Boosts Sales",
            description: isRTL
              ? "يحول التصفح إلى تجارب تفاعلية تزيد المبيعات."
              : "Turns browsing into interactive, sales-driving experiences.",
            color: "#D67C4E",
            position: "right",
          },
          {
            title: isRTL ? "مرتجعات أقل" : "Fewer Returns",
            description: isRTL
              ? "تضمن المعاينات الواقعية الاختيار الصحيح."
              : "Realistic previews ensure the right choice.",
            color: "#F3B556",
            position: "left",
          },
          {
            title: isRTL ? "يحفز المحتوى" : "Drives UGC",
            description: isRTL
              ? "يشجع على محتوى قابل للمشاركة وجاهز للمؤثرين."
              : "Encourages shareable, influencer-ready content.",
            color: "#F7EC6F",
            position: "right",
          },
          {
            title: isRTL ? "رؤى ذكية" : "Smart Insights",
            description: isRTL
              ? "يتتبع الاتجاهات وسلوك المستخدم لتحسين المنتجات والتسويق"
              : "Tracks trends and user behavior to refine products & marketing",
            color: "#7CF79D",
            position: "left",
          },
          {
            title: isRTL ? "سهولة التكامل" : "Easy Integration",
            description: isRTL
              ? "يعمل مع المواقع، التطبيقات، والمرايا الذكية."
              : "Works with sites, apps, and smart mirrors.",
            color: "#62B5D1",
            position: "right",
          },
        ]}
      />
      <TechLaunchSection dict={dict} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </div>
  );
};

export default FaceSuitePageClient;
