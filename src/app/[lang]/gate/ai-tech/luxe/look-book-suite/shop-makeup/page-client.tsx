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
      title: isRTL ? "من الإلهام إلى العمل" : "Inspiration to Action",
      desc: isRTL
        ? "سد الفجوة بين رؤية المظهر وشرائه."
        : "Bridge the gap between seeing a look and buying it.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تصور كامل" : "Full Visualization",
      desc: isRTL
        ? "ساعد العملاء على رؤية النتيجة النهائية للمكياج الكامل."
        : "Help customers visualize the end result of the full makeup look.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "قرارات واثقة" : "Confident Decisions",
      desc: isRTL
        ? "اتخاذ قرارات شراء أسرع وأكثر ثقة."
        : "Make faster, more confident purchase decisions.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تجربة وتألق" : "Try & Glow",
      desc: isRTL
        ? "تفاعل فوري مع المنتجات عبر التجربة الافتراضية."
        : "Instant interaction with products via Virtual Try-On.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "بيع المظهر" : "Sell The Look",
      desc: isRTL
        ? "شجع على شراء سلة كاملة بدلاً من منتج واحد."
        : "Encourage full-cart purchases instead of single items.",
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
            ? "مظهر المكياج الكامل بنقرة واحدة"
            : "The Complete Makeup Look, In One Click"
        }
        description={
          isRTL
            ? "تجربة بصرية ذكية تتيح للمستخدمين استكشاف إطلالات مكياج منسقة، والتفاعل مع العناصر، والشراء مباشرة من الكتالوج الخاص بك."
            : "A smart visual experience that lets users explore curated makeup looks, interact with items, and purchase directly from your catalog."
        } // (Corrected 'accessory ensembles' to 'makeup looks' based on context)
        imageUrl="/images/gate/ai-tech/shop-makeup/1.png"
        gateName={isRTL ? "تسوق المكياج" : "Shop The Look"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على تسوق المظهر – مكياج"
            : "Overview Of Shop The Look – Makeup"
        }
        what={
          isRTL
            ? "تقنية تفاعلية مدعومة بالذكاء الاصطناعي تعرض كل منتج مكياج كجزء من مظهر جمالي كامل. يمكن للمستخدمين النقر على أي عنصر - أحمر الشفاه، كريم الأساس، ظلال العيون، أو أحمر الخدود - لتجربته افتراضيًا ثم إضافته مباشرة إلى عربة التسوق."
            : "An interactive AI-powered technology that displays each makeup product as part of a complete beauty look. Users can tap on any element – lipstick, foundation, eyeshadow, or blush – to try it on virtually and then add it directly to their cart."
        } //
        why={
          isRTL
            ? "يستلهم المتسوقون من إطلالات المكياج الكاملة التي يرونها عبر الإنترنت، وليس مجرد منتج واحد. تسد هذه التقنية الفجوة بين الإلهام والعمل، مما يساعد العملاء على تصور النتيجة النهائية واتخاذ قرارات شراء أسرع وأكثر ثقة."
            : "Shoppers are inspired by full-face makeup looks they see online, not just a single product. This technology bridges inspiration and action, helping customers visualize the end result and make faster, more confident purchase decisions."
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "عرض مظهر المكياج الكامل"
              : "Complete Makeup Look Display",
            description: isRTL
              ? "يتم عرض المنتجات معًا ضمن مظهر وجه منسق وأنيق."
              : "Products are showcased together within a curated, styled face look.",
          },
          {
            title: isRTL
              ? "ربط المنتج والطبقات الديناميكية"
              : "Product Linking and Dynamic Layering",
            description: isRTL
              ? "كل عنصر من المظهر (أحمر الشفاه، كريم الأساس، أحمر الخدود، الهايلايتر، ظلال العيون، الماسكارا، إلخ) مرتبط مباشرة بكتالوجك لتسوق سلس."
              : "Every element of the look (lipstick, foundation, blush, highlighter, eyeshadow, mascara, etc.) is linked directly to your catalog for seamless shopping.",
          },
          {
            title: isRTL
              ? "رؤى المكياج في الوقت الفعلي"
              : "Real-Time Makeup Insights",
            description: isRTL
              ? "يتتبع أي إطلالات ومجموعات مكياج تجذب الانتباه، مما يساعد العلامات التجارية على تحديد الاتجاهات وتفضيلات العملاء."
              : "Tracks which makeup looks and combinations attract the most attention, helping brands identify trends and customer preferences.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "اضغط للتجربة أو الإضافة للسلة"
              : "Tap to Try-On or Add to Cart",
            description: isRTL
              ? "كل عنصر مكياج قابل للنقر، مع وصول فوري للتجربة الافتراضية أو الشراء المباشر."
              : "Each makeup item is clickable, with instant access to Virtual Try-On or direct purchase.",
          },
          {
            title: isRTL
              ? "نظام الشراء بنقرة واحدة"
              : "One-Click Purchase System",
            description: isRTL
              ? "يمكن للمستخدمين شراء المظهر الكامل - أو اختيار منتجات محددة - بنقرة واحدة فقط."
              : "Users can buy the full look—or select products—with just a single tap.",
          },
          {
            title: isRTL ? "تكامل عبر المنصات" : "Cross-Platform Integration",
            description: isRTL
              ? "يتصل بسلاسة مع منصات التجارة الإلكترونية والتطبيقات لتجربة تسوق سلسة ومتسقة."
              : "Seamlessly connects with e-commerce platforms and apps for a smooth and consistent shopping experience.",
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
        image="/images/gate/ai-tech/shop-makeup/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "تسوق المظهر - مكياج" : "Shop The Look – Makeup"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "علامات التجميل، وتجار التجزئة للمكياج، ومنصات التجارة الإلكترونية التي تتطلع إلى السماح للعملاء باستكشاف، وتجربة، وشراء إطلالات مكياج كاملة في بضع نقرات فقط."
            : "Beauty brands, makeup retailers, and e-commerce platforms looking to let customers explore, try, and shop complete makeup looks in just a few clicks."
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
