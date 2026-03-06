"use client";

import DynamicHero from "@/app/[lang]/gate/sections/DynamicHero";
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

  // Derived benefits based on the "Why it matters" text
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "من الإلهام إلى الواقع" : "Inspiration to Reality",
      desc: isRTL
        ? "حول الإلهام من المجلات ووسائل التواصل إلى تجربة واقعية."
        : "Turn inspiration from magazines and social media into reality.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "إزالة التخمين" : "Removes Guesswork",
      desc: isRTL
        ? "تخلص من الإحباط في البحث عن المنتجات المماثلة."
        : "Eliminate frustration in finding similar products.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "مطابقة فورية" : "Instant Matching",
      desc: isRTL
        ? "طابق أي مظهر مكياج بمنتجاتك في ثوانٍ."
        : "Match any makeup look to your products in seconds.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تسوق واثق" : "Confident Shopping",
      desc: isRTL
        ? "اسمح للعملاء بتجربة المظهر الكامل قبل الشراء."
        : "Let customers try on the full look before buying.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تجربة جذابة" : "Engaging Experience",
      desc: isRTL
        ? "حول اكتشاف المكياج إلى رحلة تفاعلية ممتعة."
        : "Turn makeup discovery into a fun, interactive journey.",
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
            ? "حوّل إلهام الجمال إلى اكتشاف فوري"
            : "Turn Beauty Inspiration Into Instant Discovery"
        }
        description={
          isRTL
            ? "دع عملاءك يلتقطون أي مظهر مكياج يحبونه ويعيدون ابتكاره فورًا باستخدام منتجاتك."
            : "Let your customers capture any makeup look they love and instantly recreate it using your products"
        } //
        imageUrl="/images/gate/ai-tech/find-makeup/1.png"
        gateName={isRTL ? "تقنية البحث عن المكياج" : "Find The Look-Makeup"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على البحث عن المظهر - المكياج"
            : "Overview Of Find The Look - Makeup"
        }
        what={
          isRTL
            ? "البحث عن المظهر - المكياج هي تقنية مدعومة بالذكاء الاصطناعي تكتشف إطلالات المكياج الكاملة من الصور أو التحميلات أو البث المباشر للكاميرا. تحدد العناصر الرئيسية مثل الشفاه والعيون والحواجب ولون البشرة، ثم تطابقها مع منتجات مماثلة أو مطابقة من الكتالوج الخاص بك. يمكن للمستخدمين تجربة مظهر المكياج الكامل افتراضيًا، مما يجعل الاكتشاف والتجربة والشراء سلسًا."
            : "Find The Look – Makeup is an AI-powered technology that detects full makeup looks from photos, uploads, or live camera feeds. It identifies key elements such as lips, eyes, brows, and skin tone, then maps similar or matching products from your catalog. Users can try on the complete makeup look virtually, making discovery, experimentation, and purchase seamless."
        } //
        why={
          isRTL
            ? "يستلهم المستهلكون باستمرار من الإطلالات التي يرونها عبر الإنترنت، أو في المجلات، أو على وسائل التواصل الاجتماعي. قد يكون العثور على المنتجات الدقيقة لإعادة إنشاء هذه الإطلالات مضيعة للوقت ومحبطًا. تزيل تقنية البحث عن المظهر - المكياج التخمين، مما يتيح للمستخدمين مطابقة المنتجات وتجربتها فورًا، وتحويل الإلهام إلى تجربة تسوق واثقة وجذابة."
            : "Consumers are constantly inspired by looks they see online, in magazines, or on social media. Finding the exact products to recreate these looks can be time-consuming and frustrating. Find The Look – Makeup removes the guesswork, letting users instantly match and try on products, turning inspiration into a confident, engaging shopping experience."
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL ? "كشف كامل للمكياج" : "Full Makeup Detection",
            description: isRTL
              ? "يحدد الذكاء الاصطناعي جميع عناصر المكياج من أي صورة أو بث مباشر للكاميرا."
              : "AI identifies all makeup elements from any image or live camera feed.",
          },
          {
            title: isRTL ? "مطابقة فورية للمنتجات" : "Instant Product Matching",
            description: isRTL
              ? "تتم مطابقة عناصر المكياج المكتشفة في الوقت الفعلي مع وحدات التخزين (SKUs) من الكتالوج الخاص بك."
              : "Detected makeup elements are matched in real-time with SKUs from your catalog.",
          },
          {
            title: isRTL
              ? "اقتراحات مظهر مخصصة"
              : "Personalized Look Suggestions",
            description: isRTL
              ? "يوصي الذكاء الاصطناعي بأنماط مكياج مخصصة بناءً على لون البشرة، والتفضيلات، وسلوك التصفح."
              : "AI recommends tailored makeup styles based on skin tone, preferences, and browsing behavior.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "إدخال مباشر أو تحميل" : "Live or Uploaded Input",
            description: isRTL
              ? "يمكن للمستخدمين المسح عبر الكاميرا الحية، أو تحميل صورة، أو الاختيار من الصور المحفوظة."
              : "Users can scan through a live camera, upload a photo, or select from saved images.",
          },
          {
            title: isRTL ? "دعم متعدد الأجهزة" : "Multi-Device Support",
            description: isRTL
              ? "محسن للهواتف المحمولة والأجهزة اللوحية وسطح المكتب وشاشات العرض التفاعلية داخل المتجر."
              : "Optimized for mobile, tablet, desktop, and in-store interactive displays.",
          },
          {
            title: isRTL
              ? "لوحة تحليلات ورؤى"
              : "Analytics & Insights Dashboard",
            description: isRTL
              ? "تزود العلامات التجارية ببيانات في الوقت الفعلي حول الإطلالات الرائجة، وتفاعلات المستخدمين، وأداء المنتج."
              : "Provides brands with real-time data on trending looks, user interactions, and product performance.",
          },
        ]} //
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 40.38%, #001C1C 80%)"
        dict={defaultTechLaunchDict}
      />

      <TechBenefits
        benefitCardBgColor="via-[#1DE4D0]/20"
        customTitleBackground="linear-gradient(90deg, #001C1C 0%, #04524A 51.38%, #001C1C 100%)"
        isFullWidth={false}
        title={isRTL ? "الفوائد" : "Benefits"}
        locale={routeLocale}
        image="/images/gate/ai-tech/find-makeup/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "اعثر على المظهر - مكياج" : "Find The Look-Makeup"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مثالي لعلامات التجميل، وتجار التجزئة للمكياج، ومنصات التجارة الإلكترونية التي تهدف إلى تحويل كيفية اكتشاف العملاء واستكشافهم وشرائهم للمكياج المستوحى من الاتجاهات والمشاهير وإطلالات وسائل التواصل الاجتماعي."
            : "Perfect for beauty brands, makeup retailers, and e-commerce platforms aiming to transform how customers discover, explore, and purchase makeup inspired by trends, celebrities, and social media looks."
        } //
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
