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

  // Derived benefits based on the "Why it matters" text
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعبير عن الهوية" : "Identity Expression",
      desc: isRTL
        ? "الأناقة ليست مجرد صيحات، إنها تعبير عن الهوية."
        : "Style isn't just about trends, it's about identity.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "إرشاد شخصي" : "Personal Guidance",
      desc: isRTL
        ? "إرشادات تشعر بأنها شخصية ومعبرة."
        : "Guidance that feels personal and expressive.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعزيز الثقة" : "Confidence Boosting",
      desc: isRTL
        ? "امنح المتسوقين إطلالات تعزز ثقتهم بأنفسهم."
        : "Give shoppers looks that boost their confidence.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "رحلة تعبير عن الذات" : "Journey of Self-Expression",
      desc: isRTL
        ? "حول التنسيق إلى رحلة لاكتشاف الذات."
        : "Transform styling into a journey of self-discovery.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "أصالة" : "Authenticity",
      desc: isRTL
        ? "إطلالات منسقة تشعر بأنها حقيقية وجذابة."
        : "Curated looks that feel authentic and flattering.",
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
            ? "إطلالات تعكس لغة الشخصية"
            : "Looks That Reflect The Language Of Personality"
        }
        description={
          isRTL
            ? "دليل تنسيق مدفوع بالشخصية يحلل تناغم الوجه والإشارات التعبيرية لمطابقة المستخدمين مع إطلالات جمالية وإكسسوارات تعكس شخصيتهم الحقيقية."
            : "A personality-driven styling guide that analyzes facial harmony and expressive cues to match users with beauty and accessory looks that reflect their true character"
        } //
        imageUrl="/images/gate/ai-tech/persona-looks/1.png"
        gateName={isRTL ? "مظهر الشخصية بالذكاء الاصطناعي" : "AI Persona Looks"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على مظهر الشخصية بالذكاء الاصطناعي"
            : "Overview Of The AI Persona Look"
        }
        what={
          isRTL
            ? "مظهر الشخصية بالذكاء الاصطناعي هو تجربة مدعومة بالذكاء الاصطناعي تفك شفرة الشخصية خلف الوجه. من خلال قراءة الملامح الدقيقة، والتناغم، والسمات التعبيرية، يقوم برسم خرائط للمستخدمين لإكمال إطلالات الجمال والإكسسوارات التي تعكس جوهرهم الأصيل."
            : "AI Persona Look is an AI-powered experience that decodes the personality behind the face. By reading subtle features, symmetry, and expressive traits, it maps users to complete beauty and accessory looks that mirror their authentic essence."
        } //
        why={
          isRTL
            ? "الأناقة ليست مجرد صيحات، إنها هوية. المتسوقون اليوم يريدون إرشادات تشعرهم بأنها شخصية، ومعبرة، ومعززة للثقة. يحول مظهر الشخصية بالذكاء الاصطناعي التنسيق إلى رحلة تعبير عن الذات، مما يمنح كل متسوق إطلالات منسقة تشعره بأنها حقيقية لمن يكون."
            : "Style isn't just about trends, it's about identity. Today's shoppers want guidance that feels personal, expressive, and confidence-boosting. AI Persona Looks transforms styling into a journey of self-expression, giving every shopper curated looks that feel true to who they are"
        } //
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
            title: isRTL
              ? "الاتصال بكتالوج المنتجات"
              : "Connects to Product Catalog",
            description: isRTL
              ? "يعرض الإكسسوارات الموصى بها والمتوفرة في مخزونك."
              : "Shows recommended accessories available in your inventory.",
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
            title: isRTL ? "كشف شكل الوجه" : "Facial Shape Detection",
            description: isRTL
              ? "يحلل المعالم الرئيسية مثل الفك، وعظام الخد، وعرض الجبهة لتحديد شكل الوجه."
              : "Analyzes key landmarks such as jawline, cheekbones, and forehead width to determine face shape.",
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
        image="/images/gate/ai-tech/persona-looks/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "مظهر الشخصية" : "Persona Look"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "تجار التجزئة لمستحضرات التجميل، وعلامات المجوهرات، ومنصات نمط الحياة، ومتاجر التجارة الإلكترونية التي ترغب في تقديم رحلات تنسيق مخصصة تتجاوز التوصيات الأساسية."
            : "Beauty retailers, jewelry brands, lifestyle platforms, and e-commerce stores that want to offer personalized styling journeys beyond basic recommendations"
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
