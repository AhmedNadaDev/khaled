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
      title: isRTL ? "مستوحى من التواصل الاجتماعي" : "Social Media Inspired",
      desc: isRTL
        ? "حول الإلهام من المنشورات الاجتماعية إلى مبيعات فورية."
        : "Turn inspiration from social posts into instant sales.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "يوفر الوقت" : "Saves Time",
      desc: isRTL
        ? "يلغي البحث الطويل والمحبط عن المنتجات المماثلة."
        : "Eliminates time-consuming and frustrating searches for similar items.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "إزالة التخمين" : "Removes Guesswork",
      desc: isRTL
        ? "يتيح للمستخدمين مطابقة المنتجات بدقة فورًا."
        : "Lets users instantly match products with precision.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تسوق تفاعلي" : "Interactive Shopping",
      desc: isRTL
        ? "يحول الصور الثابتة إلى تجربة اكتشاف جذابة."
        : "Turns static images into an engaging discovery experience.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "مطابقة فورية" : "Instant Matching",
      desc: isRTL
        ? "يربط رغبة المستخدم بكتالوج منتجاتك في ثوانٍ."
        : "Connects user desire to your product catalog in seconds.",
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
            ? "حوّل الأسلوب إلى استكشاف للإكسسوارات"
            : "Transform Style Into Accessory Exploration"
        }
        description={
          isRTL
            ? "تجربة بصرية ذكية تتيح للمستخدمين استكشاف مجموعات إكسسوارات منسقة، والتفاعل مع العناصر، والشراء مباشرة من الكتالوج الخاص بك."
            : "A smart visual experience that lets users explore curated accessory ensembles, interact with items, and purchase directly from your catalog."
        } //
        imageUrl="/images/gate/ai-tech/find-accessories/1.png"
        gateName={
          isRTL ? "تقنية البحث عن الإكسسوارات" : "Find The Look-Accessories"
        }
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على البحث عن المظهر - الإكسسوارات"
            : "Overview Of Find The Look - Accessories"
        }
        what={
          isRTL
            ? "تقنية البحث عن المظهر - الإكسسوارات هي تقنية مدعومة بالذكاء الاصطناعي تكتشف أنماط الإكسسوارات الكاملة من الصور أو التحميلات أو البث المباشر للكاميرا. تحدد العناصر الرئيسية مثل الأقراط والقلائد والخواتم والأساور والساعات، ثم تطابقها مع منتجات مماثلة أو مطابقة من الكتالوج الخاص بك. يمكن للمستخدمين تجربة مجموعة الإكسسوارات الكاملة افتراضيًا، مما يجعل الاكتشاف والتجربة والشراء سلسًا."
            : "Find The Look – Accessories is an AI-powered technology that detects complete accessory styles from photos, uploads, or live camera feeds. It identifies key elements such as earrings, necklaces, rings, bracelets, and watches, then maps similar or matching products from your catalog. Users can virtually try on the full accessory ensemble, making discovery, experimentation, and purchase seamless."
        } //
        why={
          isRTL
            ? "يستلهم المتسوقون باستمرار من مظهر المجوهرات والإكسسوارات التي يرونها عبر الإنترنت أو وسائل التواصل الاجتماعي. قد يكون العثور على المنتجات الدقيقة لإعادة إنشاء هذه الأنماط مضيعة للوقت ومحبطًا. تزيل تقنية البحث عن المظهر التخمين، مما يتيح للمستخدمين مطابقة المنتجات فورًا، وتحويل الإلهام إلى تجربة تسوق تفاعلية وجذابة."
            : "Shoppers are constantly inspired by jewelry and accessory looks they see online or on social media. Finding the exact products to recreate these styles can be time-consuming and frustrating. Find The Look – Accessories removes the guesswork, letting users instantly match products, turning inspiration into an engaging, interactive shopping experience."
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL ? "كشف كامل للإكسسوارات" : "Full Accessory Detection",
            description: isRTL
              ? "يحدد الذكاء الاصطناعي جميع عناصر الإكسسوارات من أي صورة أو بث مباشر للكاميرا."
              : "AI identifies all accessory elements from any image or live camera feed.",
          },
          {
            title: isRTL ? "مطابقة فورية للمنتجات" : "Instant Product Matching",
            description: isRTL
              ? "يتم مطابقة الإكسسوارات المكتشفة في الوقت الفعلي مع وحدات التخزين (SKUs) من الكتالوج الخاص بك."
              : "Detected accessories are matched in real-time with SKUs from your catalog.",
          },
          {
            title: isRTL
              ? "اقتراحات أسلوب مخصصة"
              : "Personalized Style Suggestions",
            description: isRTL
              ? "يوصي الذكاء الاصطناعي بمجموعات إكسسوارات كاملة تكمل ملابس المستخدمين وتفضيلاتهم ومناسباتهم."
              : "AI recommends full accessory combinations that complement users’ outfits, preferences, and occasions.",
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
              ? "لوحة تحليلات الاتجاهات"
              : "Trend Analytics Dashboard",
            description: isRTL
              ? "تزود العلامات التجارية برؤى في الوقت الفعلي حول أنماط الإكسسوارات الشائعة، وتفاعل المستخدمين، والطلب على المنتجات."
              : "Provides brands with real-time insights on trending accessory styles, user engagement, and product demand.",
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
        image="/images/gate/ai-tech/find-accessories/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={
          isRTL ? "اعثر على المظهر - إكسسوارات" : "Find The Look-Accessories"
        }
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مثالي لعلامات المجوهرات والإكسسوارات، وتجار التجزئة للأزياء، ومنصات التجارة الإلكترونية التي تهدف إلى إحداث ثورة في كيفية اكتشاف العملاء واستكشافهم وشرائهم للمظاهر المستوحاة من الاتجاهات أو المؤثرين أو وسائل التواصل الاجتماعي."
            : "Ideal for jewelry and accessory brands, fashion retailers, and e-commerce platforms aiming to revolutionize how customers discover, explore, and purchase looks inspired by trends, influencers, or social media."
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
