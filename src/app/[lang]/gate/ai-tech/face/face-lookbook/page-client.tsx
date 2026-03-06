"use client";

import DynamicHero from "../../../sections/DynamicHero";
import { Footer } from "@/components/templates/footer";
import type { Locale } from "@/i18n-config";
import { MessageCircleHeart } from "lucide-react";
import NovaGatesNavbar from "@/components/nav/navbar";
import Overview3DViewTech from "@/components/templates/overview-3d-view";
import TechBenefits from "@/components/templates/tech-benefits";
import TechCTA from "@/components/templates/tech-cta";
import TechFeatures from "@/components/templates/tech-features";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface ClientProps {
  routeLocale: Locale;
  dict: any;
}

export default function PageClient({ routeLocale, dict }: ClientProps) {
  const isRTL = routeLocale === "ar";

  // Benefits data (Generic placeholder maintained as per previous patterns
  // or customized if you have specific benefit cards in mind, currently using standard ones)
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "اكتشاف مخصص" : "Personalized Discovery",
      desc: isRTL
        ? "حول التسوق إلى تجربة شخصية وموجهة."
        : "Turn shopping into an intimate, guided experience.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعزيز التفاعل" : "Boosts Engagement",
      desc: isRTL
        ? "يشجع المتسوقين على استكشاف إطلالات لم يكونوا ليفكروا فيها من قبل."
        : "Encourages shoppers to explore looks they wouldn’t have otherwise considered.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تقليل التردد" : "Reduces Uncertainty",
      desc: isRTL
        ? "يمنح العملاء الثقة في اختيار الأنماط التي تناسب ملامحهم."
        : "Gives customers confidence in choosing styles that suit their features.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "علامة تجارية مبتكرة" : "Innovative Brand",
      desc: isRTL
        ? "تميز عن غيرك بتقديم تجربة تنسيق مدعومة بالذكاء الاصطناعي."
        : "Stand out by offering an AI-powered styling experience.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "زيادة الولاء" : "Drives Loyalty",
      desc: isRTL
        ? "العملاء أكثر عرضة للشراء عندما يشعرون أن الإطلالة صممت لهم."
        : "Customers are more likely to buy when they feel a look is tailored to them.",
    },
  ];

  return (
    <div
      className={`text-nova-text-light min-h-screen bg-[#000d0d] ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      <div className="inset-0 h-full w-full" dir="ltr">
        <NovaGatesNavbar dict={dict} locale={routeLocale} />
      </div>

      <DynamicHero
        title={
          isRTL
            ? "إطلالات تناسب ملامح المتسوق"
            : "Looks That Match Shopper’s Face"
        }
        description={
          isRTL
            ? "أداة ذكاء اصطناعي متقدمة تربط بين تحليل الوجه والتنسيق المنسق، لتوصية إطلالات تجميلية وإكسسوارات تتناغم مع الملامح الفريدة لكل مستخدم."
            : "An advanced AI tool that bridges facial analysis with curated styling, recommending beauty and accessory looks that resonate with each user’s unique features"
        }
        imageUrl="/images/gate/ai-tech/face-look/1.png" // Update this path to your actual image
        gateName={isRTL ? "إطلالة الوجه بالذكاء الاصطناعي" : "AI Face Look"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0" // Using the teal color from the screenshot
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على تقنية إطلالة الوجه"
            : "Overview Of The AI Face Look"
        }
        what={
          isRTL
            ? "نظام ذكي يعمل بالذكاء الاصطناعي يترجم ملامح الوجه إلى إلهام للأناقة. من خلال تحليل الخطوط والتناسق والتعابير عبر الكاميرا الحية، يستمد من كتالوجات المظهر (Lookbooks) المنسقة لتوصية إطلالات المكياج، واللوحات، وتنسيقات الإكسسوارات التي تتماشى بشكل طبيعي مع مظهر المستخدم."
            : "An intelligent AI-powered system that translates facial features into style inspiration. By analyzing contours, symmetry, and expressions via live camera, it pulls from curated Lookbooks to recommend Make-up looks, palettes, and accessory pairings that naturally align with the user’s look"
        }
        why={
          isRTL
            ? "الأناقة هي تعبير عن الذات. غالبًا ما يشعر المتسوقون بالإرهاق من الخيارات اللامتناهية ويجدون صعوبة في تخيل كيف ستناسبهم الإطلالات. تزيل هذه التقنية هذا الشك من خلال إنشاء رحلة أسلوب شخصية وتفاعلية، مما يساعد العملاء على اكتشاف إطلالات كاملة تبدو أصلية وجذابة."
            : "Style is more than just wearing, it’s self-expression. Shoppers often feel overwhelmed by endless choices online and struggle to imagine how looks will suit them. AI Face Look removes this uncertainty by creating a personalized, visually interactive style journey, helping customers discover full looks that feel authentic, flattering, and inspiring"
        }
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خرائط الوجه بالذكاء الاصطناعي"
              : "AI-Driven Facial Mapping",
            description: isRTL
              ? "يحلل تناغم الوجه، والخطوط، والتعابير لفك شفرة الإطلالات المناسبة."
              : "Analyzes facial harmony, contours, and expressions to decode suitable looks",
          },
          {
            title: isRTL
              ? "مطابقة الأسلوب المخصص للغاية"
              : "Hyper-Personalized Style Matching",
            description: isRTL
              ? "يقترح إطلالات مكياج، ولوحات ألوان، وإكسسوارات مصممة خصيصًا لوجه كل مستخدم."
              : "Suggests make-up looks, color palettes, and accessories tailored to each user’s face",
          },
          {
            title: isRTL
              ? "مرتبط مباشرة بالكتالوج الخاص بك"
              : "Linked Directly to Your Catalog",
            description: isRTL
              ? "كل إطلالة موصى بها ترتبط بـ SKUs من متجرك للتسوق الفوري."
              : "Each recommended look connects to SKUs from your store for instant shopping",
          },
        ]}
        rightColumnFeatures={[
          {
            // Note: Figma said "Perfume Matching" here, but context is "Lookbook".
            // I corrected the text to "Look Matching" for accuracy, or you can revert to "Perfume" if intended.
            title: isRTL
              ? "مطابقة الإطلالات الشخصية"
              : "Personalized Look Matching",
            description: isRTL
              ? "يستمد من كتالوجات العلامة التجارية والمجموعات الموسمية لتقديم توصيات في الوقت الفعلي."
              : "Pulls from brand Lookbooks and seasonal collections for real-time recommendations",
          },
          {
            title: isRTL ? "سلس عبر المنصات" : "Seamless Cross-Platform",
            description: isRTL
              ? "يعمل عبر المتصفح، بدون تطبيقات، ويعمل بسلاسة على الهاتف، سطح المكتب، والأجهزة اللوحية."
              : "Browser-based, app-free, works smoothly on mobile, desktop, and tablets",
          },
          {
            title: isRTL ? "رؤى مبنية على السلوك" : "Behavior-Driven Insights",
            description: isRTL
              ? "يتتبع تفاعلات المستخدم لتحسين التوصيات وزيادة التفاعل."
              : "Tracks user interactions to refine recommendations and boost engagement.",
          },
        ]}
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 40.38%, #001C1C 80%)"
        dict={defaultTechLaunchDict}
      />

      <TechBenefits
        benefitCardBgColor="via-[#1DE4D0]/20"
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 51.38%, #001C1C 100%)"
        isFullWidth={false}
        title={isRTL ? "الفوائد" : "Benefits"}
        locale={routeLocale}
        image="/images/gate/ai-tech/face-look/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "إطلالة الوجه" : "AI Face Look"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "علامات المجوهرات، تجار التجزئة لمنتجات التجميل، ومنصات التجارة الإلكترونية التي تهدف إلى إعادة تعريف الأناقة بتخصيص مدعوم بالذكاء الاصطناعي."
            : "Jewelry brands, beauty retailers, and e-commerce platforms aiming to redefine styling with AI-driven personalization."
        }
        dict={defaultTechLaunchDict}
        locale={routeLocale}
        bgColor="#1DE4D0"
      />

      <TechLaunchSection
        withStars={false}
        accentColor="#1DE4D0"
        customBg="#000d0d"
        title={
          isRTL
            ? "هل أنت مستعد لإطلاق بوابة تقنية الذكاء الاصطناعي؟"
            : "Are You Ready To Launch AI Tech Gate?"
        }
        subtitle={
          isRTL
            ? "مجموعات أدوات تطوير البرمجيات (SDKs) والإضافات لدمج سلس في المواقع الإلكترونية وتطبيقات الهاتف، سواء كنت تدير متجرًا عبر الإنترنت أو تطبيقًا للهاتف المحمول، فنحن نغطي احتياجاتك."
            : "SDKs and plugins for smooth integration in websites & mobile applications whether you’re running an online store or a mobile app, we’ve got you covered."
        }
        dict={defaultTechLaunchDict}
        locale={routeLocale}
      />

      <Footer dict={defaultTechLaunchDict} locale={routeLocale} />
    </div>
  );
}
