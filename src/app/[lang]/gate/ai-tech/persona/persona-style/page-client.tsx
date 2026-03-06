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
      title: isRTL ? "مشتريات ذات معنى" : "Meaningful Purchases",
      desc: isRTL
        ? "المتسوقون يريدون مشتريات تقول شيئاً عن شخصيتهم."
        : "Shoppers want purchases that say something about them.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "توافق الهوية" : "Identity Alignment",
      desc: isRTL
        ? "سد الفجوة بين الجمال والهوية الشخصية."
        : "Bridge the gap between beauty and personal identity.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تجربة بديهية" : "Intuitive Experience",
      desc: isRTL
        ? "اجعل التنسيق شخصياً، عاطفياً، وسهل الفهم."
        : "Make styling personal, emotional, and intuitive.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "أكثر من مجرد مقاس" : "More Than Just Fit",
      desc: isRTL
        ? "تجاوز ما يناسب الشكل إلى ما يناسب الروح."
        : "Go beyond what fits the shape to what fits the soul.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعبير عن الذات" : "Self-Expression",
      desc: isRTL
        ? "ساعد العملاء على التعبير عن أنفسهم من خلال الإكسسوارات."
        : "Help customers express themselves through accessories.",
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
            ? "أناقة تعكس جوهر الشخصية، ليس فقط المظهر"
            : "Style That Matches Who They Are, Not Just How They Look"
        }
        description={
          isRTL
            ? "نظام توصية إكسسوارات مبني على الشخصية يحلل الملامح الشخصية والوجهية لاقتراح إكسسوارات تعكس هوية المستخدم."
            : "A personality-driven accessory recommender that analyzes facial and personal features to suggest accessories that reflect the user’s identity"
        } //
        imageUrl="/images/gate/ai-tech/persona-style/1.png"
        gateName={isRTL ? "نمط الشخصية بالذكاء الاصطناعي" : "AI Persona Style"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على نمط الشخصية بالذكاء الاصطناعي"
            : "Overview Of The AI Persona Style"
        }
        what={
          isRTL
            ? "نمط الشخصية بالذكاء الاصطناعي هو تجربة مدعومة بالذكاء الاصطناعي تفك شفرة شخصية الأناقة للمستخدم من خلال تحليل التناغم، والبنية، والإشارات الجمالية الدقيقة. ثم توصي بالإكسسوارات التي تتناغم مع طابعهم وتعزز تعبيرهم عن الذات."
            : "AI Persona Style is an AI-powered experience that decodes the user’s style personality by analyzing harmony, structure, and subtle aesthetic cues. It then recommends the accessories that resonate with their vibe and enhance their self-expression."
        } //
        why={
          isRTL
            ? "المتسوقون اليوم يبحثون عن أكثر من مجرد ما يناسبهم، يريدون أن يشعروا بأن مشترياتهم تقول شيئًا عنهم. يسد نمط الشخصية بالذكاء الاصطناعي الفجوة بين الهوية والجمال، مما يجعل التنسيق شخصيًا، وعاطفيًا، وبديهيًا."
            : "Today's shoppers are looking for more than just what fits, they want to feel like their purchases say something about them. AI Persona Style bridges the gap between identity and beauty, making styling personal, emotional, and intuitive"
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
        image="/images/gate/ai-tech/persona-style/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "نمط الشخصية" : "Persona Style"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مبني لعلامات الإكسسوارات والأزياء، وتجار التجزئة، ومنصات التجارة الإلكترونية، وخدمات التنسيق التي ترغب في تقديم توصيات مخصصة تتماشى مع الشخصية الفريدة لكل عميل."
            : "Built for accessories and fashion brands, retailers, e-commerce platforms, and styling services that want to deliver personalized recommendations aligned with each customer’s unique personality"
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
