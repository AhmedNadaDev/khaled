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

  // Derived benefits based on the "Why it matters" concept (Identity, Storytelling, Emotion)
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "اتصال عاطفي" : "Emotional Connection",
      desc: isRTL
        ? "اربط المستخدمين بالعطور التي تعكس جوهرهم الداخلي."
        : "Connect users with scents that reflect their inner essence.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "سرد القصص" : "Storytelling",
      desc: isRTL
        ? "اجعل العطر يروي قصة المستخدم الفريدة."
        : "Let the fragrance tell the user's unique story.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "اكتشاف لا يُنسى" : "Unforgettable Discovery",
      desc: isRTL
        ? "حول التسوق إلى رحلة شخصية لا تُنسى."
        : "Transform shopping into a memorable, personalized journey.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "يعزز الهوية" : "Enhances Identity",
      desc: isRTL
        ? "العطر ليس مجرد رائحة، إنه هوية في زجاجة."
        : "Perfume isn't just a scent, it's identity in a bottle.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "ولاء للعلامة التجارية" : "Brand Loyalty",
      desc: isRTL
        ? "العملاء يعودون للتجربة التي تفهمهم بعمق."
        : "Customers return for the experience that deeply understands them.",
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
            ? "عطور تتحدث لغة الشخصية"
            : "Fragrances That Speak The Language Of Personality"
        }
        description={
          isRTL
            ? "نظام توصية عطور يعتمد على الشخصية يحلل تناغم الوجه والإشارات العاطفية لمطابقة كل مستخدم مع الروائح التي تعكس جوهره الداخلي."
            : "A personality-driven perfume recommender that analyzes facial harmony and emotional cues to match each user with the scents that reflect their inner essence."
        }
        imageUrl="/images/gate/ai-tech/persona-essence/1.png" // Updated per pattern
        gateName={
          isRTL ? "جوهر الشخصية بالذكاء الاصطناعي" : "AI Persona Essence"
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
            ? "نظرة عامة على جوهر الشخصية بالذكاء الاصطناعي"
            : "Overview Of The AI Persona Essence"
        }
        what={
          isRTL
            ? "جوهر الشخصية بالذكاء الاصطناعي هو تجربة متقدمة مدعومة بالذكاء الاصطناعي تفك شفرة الشخصية خلف الوجه. من خلال قراءة الملامح الدقيقة، والتناغم، والسمات التعبيرية، تقوم برسم خرائط للمستخدمين لملفات العطور التي تعكس طابعهم الفريد سواء كان جريئًا، رومانسيًا، منعشًا، أو غامضًا."
            : "AI Persona Essence is an advanced AI-powered experience that decodes the personality behind the face. By reading subtle features, harmony, and expressive traits, it maps users to fragrance profiles that mirror their unique vibe whether bold, romantic, fresh, or mysterious."
        }
        why={
          isRTL
            ? "العطر ليس مجرد رائحة، إنه هوية في زجاجة. المتسوقون اليوم لا يريدون فقط رائحة طيبة؛ يريدون عطرهم أن يروي قصتهم. جوهر الشخصية بالذكاء الاصطناعي يحول طريقة اكتشاف العملاء للعطور، مما يجعلها شخصية، عاطفية، ولا تُنسى."
            : "Perfume isn't just a scent, it's identity in a bottle. Shoppers today don't just want to smell nice; they want their fragrance to tell their story. AI Persona Essence transforms the way customers discover perfumes, making it personal, emotional, and unforgettable."
        }
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png" // Placeholder or specific feature image
        leftColumnFeatures={[
          {
            title: isRTL
              ? "رسم خرائط الرائحة بالذكاء الاصطناعي"
              : "AI-Powered Scent Mapping",
            description: isRTL
              ? "يربط إشارات الشخصية بعائلات العطور."
              : "Connects personality cues to fragrance families.",
          },
          {
            title: isRTL
              ? "مطابقة المزاج الشخصية"
              : "Personalized Mood Matching",
            description: isRTL
              ? "يواءم العطور مع الشخصية، من الثقة إلى الهدوء، ومن الرومانسية إلى المغامرة."
              : "Aligns perfumes with personality, from confidence to calmness, romance to adventure.",
          },
          {
            title: isRTL ? "عالمي وشامل" : "Universal & Inclusive",
            description: isRTL
              ? "يعمل عبر مستخدمين متنوعين ومجموعات عطور عالمية."
              : "Works across diverse users and global perfume collections.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL ? "توصيف الوجه للعطر" : "Face-to-Fragrance Profiling",
            description: isRTL
              ? "يحلل تناغم الوجه والسمات التعبيرية لكشف تطابقات العطر المميزة."
              : "Analyzes facial harmony and expressive traits to uncover signature scent matches.",
          },
          {
            title: isRTL
              ? "متصل بكتالوج العطور الخاص بك"
              : "Connected to Your Perfume Catalog",
            description: isRTL
              ? "يربط التوصيات مباشرة بوحدات التخزين (SKUs) المتاحة في متجرك."
              : "Links matches directly to SKUs available in your store.",
          },
          {
            title: isRTL ? "جاهز لجميع القنوات" : "Omnichannel Ready",
            description: isRTL
              ? "يقدم تجارب سلسة على الويب، والهاتف المحمول، والأكشاك، والمرايا الذكية داخل المتجر."
              : "Delivers seamless experiences on web, mobile, kiosks, and in-store smart mirrors.",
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
        image="/images/gate/ai-tech/persona-essence/2.png" // Updated per pattern
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "جوهر الشخصية" : "Persona Essence"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "دور العطور، تجار التجزئة للعطور، منصات التجارة الإلكترونية الفاخرة، وعلامات نمط الحياة التي ترغب في تقديم رحلات عطرية لا تُنسى وشخصية."
            : "Perfume houses, fragrance retailers, luxury e-commerce platforms, and lifestyle brands that want to deliver unforgettable, personalized fragrance journeys."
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
