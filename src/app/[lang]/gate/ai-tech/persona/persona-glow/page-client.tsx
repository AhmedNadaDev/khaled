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

  // Derived benefits based on the "Why it matters" concept
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "الشعور بالرضا" : "Feel Good Factor",
      desc: isRTL
        ? "المتسوقون لا يريدون فقط المظهر الجيد، بل يريدون الشعور به."
        : "Shoppers don't just want to look good, they want to feel good.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعبير عن الشخصية" : "Personality Expression",
      desc: isRTL
        ? "اربط توصيات المنتج بالتعبير عن الذات والشخصية."
        : "Connect product recommendations to personality expression.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تخصيص أعمق" : "Deeper Customization",
      desc: isRTL
        ? "افتح طبقة جديدة من التخصيص تتجاوز لون البشرة."
        : "Unlock a new layer of customization beyond skin tone.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "يتجاوز شكل الوجه" : "Beyond Face Shape",
      desc: isRTL
        ? "ركز على الجوهر الداخلي للمستخدم وليس فقط المقاييس الجسدية."
        : "Focus on the user's inner vibe, not just physical metrics.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "رابط عاطفي" : "Emotional Bond",
      desc: isRTL
        ? "أنشئ اتصالاً عاطفياً يجعل العلامة التجارية لا تُنسى."
        : "Create an emotional connection that makes the brand unforgettable.",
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
            ? "مكياج يعكس الجوهر الداخلي للمستخدم"
            : "Makeup That Reflects The User's Inner Vibe"
        }
        description={
          isRTL
            ? "محرك ذكاء اصطناعي ذكي يفك شفرة الشخصية خلف الوجه باستخدام إشارات دقيقة للتوصية بظلال المكياج والأنماط التي تعكس الهالة الفريدة للمستخدم."
            : "A smart AI engine that decodes the personality behind the face using subtle cues to recommend makeup shades and styles that reflect the user's unique vibe."
        }
        imageUrl="/images/gate/ai-tech/persona-glow/1.png" // Follows established pattern
        gateName={isRTL ? "تألق الشخصية بالذكاء الاصطناعي" : "AI Persona Glow"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على تألق الشخصية بالذكاء الاصطناعي"
            : "Overview Of The AI Persona Glow"
        }
        what={
          isRTL
            ? "تألق الشخصية بالذكاء الاصطناعي هو محرك ذكي يفك شفرة الشخصية الكامنة خلف الوجه باستخدام إشارات دقيقة من هيكل الوجه، والتعبيرات، والتناسق. ثم يوصي بظلال المكياج، واللمسات النهائية، والأنماط التي تعكس الجوهر الداخلي للمستخدم."
            : "AI Persona Glow is a smart AI engine that decodes the personality behind the face using subtle cues from facial structure, expressions, and symmetry. It then recommends makeup shades, finishes, and styles that reflect the user's inner vibe."
        } //
        why={
          isRTL
            ? "المتسوقون لا يريدون فقط أن يبدوا بمظهر جيد، بل يريدون أن يشعروا بالرضا. من خلال ربط توصيات المنتجات بالتعبير عن الشخصية، يفتح 'تألق الشخصية' طبقة جديدة من التخصيص تتجاوز لون البشرة أو شكل الوجه."
            : "Shoppers don't just want to look good, they want to feel good. By connecting product recommendations to personality expression, AI Persona Glow unlocks a new layer of customization that goes beyond skin tone or face shape."
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "مطابقة المنتجات بناءً على الشخصية"
              : "Personality-Based Product Matching",
            description: isRTL
              ? "يوصي بمنتجات المكياج بناءً على الشخصية."
              : "Recommends make-up products based on personality.",
          },
          {
            title: isRTL
              ? "إطلالات متوافقة عاطفياً"
              : "Emotionally Aligned Looks",
            description: isRTL
              ? "يطابق جمالية المكياج المناسبة مع المزاج المناسب."
              : "Matches the right makeup aesthetic to the right mood.",
          },
          {
            title: isRTL ? "توافق عبر المنصات" : "Cross-Platform Compatibility",
            description: isRTL
              ? "يعمل بسلاسة على الهاتف، وسطح المكتب، والمرايا الذكية بدون تطبيقات."
              : "Seamlessly works on mobile, desktop, and smart mirrors without apps.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "قراءة الوجه بالذكاء الاصطناعي"
              : "AI-Powered Face Reading",
            description: isRTL
              ? "يحلل الملامح الدقيقة والهندسة لاستنتاج السمات التعبيرية."
              : "Analyzes micro-features and geometry to infer expressive traits.",
          },
          {
            title: isRTL
              ? "يعمل عبر جميع ألوان البشرة والأعمار"
              : "Works Across Skin Tones & Ages",
            description: isRTL
              ? "تقنية شاملة مدربة على وجوه حقيقية وأنماط مكياج متنوعة."
              : "Inclusive technology trained on diverse real faces and makeup styles.",
          },
          {
            title: isRTL ? "تكامل الكتالوج" : "Catalog Integration",
            description: isRTL
              ? "يربط التوصيات مباشرة بـ SKUs لاكتشاف المنتجات وشرائها فورًا."
              : "Links recommendations directly to SKUs for instant product discovery and purchase.",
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
        image="/images/gate/ai-tech/persona-glow/2.png" // Follows established pattern
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "تألق الشخصية" : "Persona Glow"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مبني لعلامات التجميل، وتجار التجزئة لمستحضرات التجميل، ومنصات التجارة الإلكترونية التي ترغب في تقديم توصيات مكياج مخصصة بناءً على الشخصية الفريدة لكل عميل."
            : "Built for beauty brands, cosmetic retailers, and e-commerce platforms that want to offer personalized makeup recommendations based on each customer's unique personality."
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
