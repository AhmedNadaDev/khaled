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

  // Derived benefits based on the "Why it matters" concept from the Face Stylist context
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تنسيق شخصي فوري" : "Instant Personal Styling",
      desc: isRTL
        ? "توصيات إكسسوارات فورية بناءً على شكل الوجه."
        : "Immediate accessory recommendations based on face geometry.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تقليل المرتجعات" : "Reduces Returns",
      desc: isRTL
        ? "العملاء يشترون ما يناسبهم حقاً، مما يقلل من عمليات الإرجاع."
        : "Shoppers buy what truly fits, significantly lowering return rates.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تسوق أسرع" : "Faster Shopping",
      desc: isRTL
        ? "يزيل الحيرة من الاختيار ويوجه العميل للمنتج المثالي مباشرة."
        : "Removes decision fatigue and guides customers straight to the perfect item.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تجربة ممتعة" : "Enjoyable Experience",
      desc: isRTL
        ? "يحول التسوق إلى تجربة تفاعلية وممتعة بدلاً من التجربة والخطأ."
        : "Turns shopping into an interactive, fun experience rather than trial and error.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "دقة عالية" : "High Accuracy",
      desc: isRTL
        ? "مدعوم برؤية حاسوبية متقدمة لضمان التوافق المثالي."
        : "Powered by advanced computer vision to ensure perfect compatibility.",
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
            ? "حوّل كل وجه إلى فرصة للتأنق"
            : "Turn Every Face Into A Styling Opportunity"
        }
        description={
          isRTL
            ? "أداة قوية تحلل شكل الوجه والملامح باستخدام رؤية الكمبيوتر لتوصية الإكسسوارات الأكثر ملاءمة وجاذبية."
            : "A powerful tool that analyzes facial shape and features using computer vision to recommend the most flattering accessories"
        }
        imageUrl="/images/gate/ai-tech/face-stylist/1.png" // Update image path
        gateName={isRTL ? "مصفف الوجه بالذكاء الاصطناعي" : "AI Face Stylist"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على مصفف الوجه بالذكاء الاصطناعي"
            : "Overview Of The AI Face Stylist"
        }
        what={
          isRTL
            ? "مصفف الوجه بالذكاء الاصطناعي هو أداة للتعرف على الوجه وتحليله تقرأ بنية وجه المستخدم وتقترح تلقائيًا أفضل الإكسسوارات المناسبة. إنه مثل مصفف شخصي مدعوم بالذكاء الاصطناعي، داخل متجرك الإلكتروني مباشرة."
            : "AI Face Stylist is a facial recognition and analysis tool that reads the user’s face structure and automatically suggests the best-fitting accessories. It’s like a personal stylist powered by AI, right in your online store."
        }
        why={
          isRTL
            ? "الإكسسوارات شخصية للغاية، وما يبدو رائعًا على وجه قد لا يناسب آخر. مع مصفف الوجه بالذكاء الاصطناعي، يحصل العملاء على توصيات إكسسوارات مخصصة دون تجربة وخطأ، مما يجعل التسوق أسرع وأكثر متعة ودقة بكثير."
            : "Accessories are highly personal, and what looks great on one face may not suit another. With AI Face Stylist, customers get personalized accessory recommendations without trial and error, making shopping faster, more enjoyable, and far more accurate."
        }
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خرائط الأناقة بالذكاء الاصطناعي"
              : "AI Style Mapping",
            description: isRTL
              ? "يوصي بالإكسسوارات (مثل الأقراط، النظارات، القبعات) التي تتناغم مع كل شكل وجه ومجموعة ملامح."
              : "Recommends accessories (e.g., earrings, glasses, hats) that harmonize with each face shape and feature set.",
          },
          {
            title: isRTL ? "كشف شكل الوجه" : "Facial Shape Detection",
            description: isRTL
              ? "يحلل المعالم الرئيسية مثل الفك، وعظام الخد، وعرض الجبهة لتحديد شكل الوجه."
              : "Analyzes key landmarks such as jawline, cheekbones, and forehead width to determine face shape.",
          },
          {
            title: isRTL ? "لوحة تحليلات ذكية" : "Smart Analytics Dashboard",
            description: isRTL
              ? "تتبع سلوك المستخدم، وتفاعل المنتجات، ورؤى التحويل."
              : "Track user behavior, product engagement, and conversion insights.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "الاتصال بكتالوج المنتجات"
              : "Connects to Product Catalog",
            description: isRTL
              ? "يعرض الإكسسوارات الموصى بها والمتوفرة في مخزونك."
              : "Shows recommended accessories available in your inventory.",
          },
          {
            title: isRTL ? "توافق متعدد الأجهزة" : "Multi-Device Compatibility",
            description: isRTL
              ? "يعمل على الهاتف المحمول، وسطح المكتب، والمرايا الذكية دون الحاجة لتثبيت تطبيق."
              : "Works on mobile, desktop, and smart mirrors without the need for app installation.",
          },
          {
            title: isRTL
              ? "مجموعة بيانات تصميم شاملة"
              : "Inclusive Design Dataset",
            description: isRTL
              ? "مدرب على هياكل وجوه وأنماط متنوعة لتوصيات دقيقة وعالمية."
              : "Trained on diverse facial structures and styles for accurate, global recommendations.",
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
        image="/images/gate/ai-tech/face-stylist/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "مصفف الوجه" : "Face Stylist"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مصممة لعلامات المجوهرات، وشركات النظارات، وتجار التجزئة للأزياء، ومنصات التجارة الإلكترونية التي ترغب في السماح للعملاء بمطابقة الإكسسوارات مع ملامح وجوههم الفريدة لتجربة تسوق مخصصة."
            : "Built for jewelry brands, eyewear companies, fashion retailers, and e-commerce platforms that want to let customers match accessories to their unique facial features for a personalized shopping experience."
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
