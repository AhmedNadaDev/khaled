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
      title: isRTL ? "إلهام كامل" : "Full Inspiration",
      desc: isRTL
        ? "ألهم المتسوقين بمجموعات إكسسوارات كاملة كما يرونها عبر الإنترنت."
        : "Inspire shoppers with full accessory sets as they see online.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تصور أسهل" : "Easier Visualization",
      desc: isRTL
        ? "ساعد العملاء على تخيل التأثير الكامل للإكسسوارات معاً."
        : "Help technology helps them visualize the full effect together.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "خلط ومطابقة" : "Mix & Match",
      desc: isRTL
        ? "اجعل من السهل تنسيق القطع ومطابقتها والشراء بثقة."
        : "Make it easier to mix, match, and purchase confidently.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "زيادة المبيعات" : "Boosts Sales",
      desc: isRTL
        ? "شجع على شراء المظهر الكامل بدلاً من قطعة واحدة فقط."
        : "Encourage buying the full look instead of just one piece.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تجربة مؤثرين" : "Influencer Style",
      desc: isRTL
        ? "قدم تجربة تسوق تشبه تنسيقات المؤثرين المحبوبة."
        : "Offer a shopping experience styled like popular influencers.",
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
            ? "نمط الإكسسوار الكامل بنقرة واحدة"
            : "The Complete Accessory Style In One Click"
        }
        description={
          isRTL
            ? "تجربة بصرية ذكية تتيح للمستخدمين استكشاف مجموعات إكسسوارات منسقة، والتفاعل مع العناصر، والشراء مباشرة من الكتالوج الخاص بك."
            : "A smart visual experience that lets users explore curated accessory ensembles, interact with items, and purchase directly from your catalog."
        } //
        imageUrl="/images/gate/ai-tech/shop-accessories/1.png"
        gateName={isRTL ? "تسوق الإكسسوارات" : "Shop the Accessories"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على تسوق المظهر – الإكسسوارات"
            : "Overview Of Shop The Look – Accessories"
        }
        what={
          isRTL
            ? "تقنية تفاعلية مدعومة بالذكاء الاصطناعي تعرض كل إكسسوار كجزء من مظهر أنيق كامل. يمكن للمستخدمين النقر على أي عنصر - أقراط، قلائد، أساور، خواتم، أو ساعات - لاستكشاف التفاصيل وإضافتها مباشرة إلى عربة التسوق الخاصة بهم."
            : "An interactive AI-powered technology that displays each accessory as part of a complete styled look. Users can tap on any item – earrings, necklaces, bracelets, rings, or watches – to explore details and add it directly to their cart."
        } //
        why={
          isRTL
            ? "يستلهم المتسوقون من مجموعات الإكسسوارات الكاملة التي يرونها عبر الإنترنت أو المنسقة على المؤثرين، وليس فقط قطعة واحدة. تساعد هذه التقنية على تصور التأثير الكامل، مما يسهل عملية الخلط والمطابقة والشراء بثقة."
            : "Shoppers are inspired by full accessory sets they see online or styled on influencers, not just one piece. This technology helps them visualize the full effect, making it easier to mix, match, and purchase confidently."
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "عرض مظهر الإكسسوار الكامل"
              : "Complete Accessory Look Display",
            description: isRTL
              ? "يتم تقديم المنتجات معًا في إطلالات منسقة وأنيقة."
              : "Products are presented together in curated, styled looks.",
          },
          {
            title: isRTL
              ? "ربط المنتج والطبقات الديناميكية"
              : "Product Linking and Dynamic Layering",
            description: isRTL
              ? "كل إكسسوار (أقراط، قلائد، أساور، إلخ) مرتبط مباشرة بكتالوجك لتسوق سلس."
              : "Every accessory (earrings, necklaces, bracelets, rings, watches, etc.) is linked directly to your catalog for seamless shopping.",
          },
          {
            title: isRTL
              ? "رؤى الإكسسوارات في الوقت الفعلي"
              : "Real-Time Accessory Insights",
            description: isRTL
              ? "يتتبع أي مجموعات إكسسوارات تجذب الانتباه، مما يساعد العلامات التجارية على اكتشاف الاتجاهات وتفضيلات العملاء."
              : "Tracks which accessory sets attract the most attention, helping brands spot trends and customer preferences.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "اضغط للتجربة، العرض أو الإضافة للسلة"
              : "Tap to Try-on, View or Add to Cart",
            description: isRTL
              ? "كل إكسسوار قابل للنقر، مما يمنح وصولاً فوريًا لتفاصيل المنتج، التجربة الافتراضية أو الشراء المباشر."
              : "Each accessory is clickable, giving instant access to product details, Virtual Try-on or direct purchase.",
          },
          {
            title: isRTL
              ? "نظام الشراء بنقرة واحدة"
              : "One-Click Purchase System",
            description: isRTL
              ? "يمكن للمستخدمين شراء مظهر الإكسسوار الكامل - أو اختيار عناصر فردية - بنقرة واحدة."
              : "Users can purchase the full accessory look—or select individual items—with a single tap.",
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
        image="/images/gate/ai-tech/shop-accessories/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={
          isRTL ? "تسوق المظهر - إكسسوارات" : "Shop The Look – Accessories"
        }
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "علامات المجوهرات، وتجار التجزئة للإكسسوارات، ومنصات التجارة الإلكترونية التي تهدف إلى السماح للعملاء باستكشاف، وتنسيق، وشراء إطلالات إكسسوارات كاملة ببضع نقرات فقط."
            : "Jewelry brands, accessory retailers, and e-commerce platforms aiming to let customers explore, style, and shop complete accessory looks with just a few clicks."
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
