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

  // Derived benefits based on the "Why it matters" text from screenshots
  const benefitsData = [
    {
      icon: MessageCircleHeart,
      title: isRTL ? "إرشادات مستوى الخبراء" : "Expert-Level Guidance",
      desc: isRTL
        ? "ساعد المستخدمين على الشعور بالفهم والدعم من خلال نصائح مخصصة."
        : "Helping users feel seen, understood, and supported with tailored advice.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "بناء الثقة" : "Builds Trust",
      desc: isRTL
        ? "يعالج شعور العملاء بالإرهاق ويمنحهم الثقة في خياراتهم."
        : "Overcomes customer overwhelm and gives confidence in their choices.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تحسين التحويل" : "Improves Conversion",
      desc: isRTL
        ? "توصيات دقيقة تؤدي إلى قرارات شراء أسرع وأكثر رضا."
        : "Precise recommendations lead to faster and happier purchase decisions.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "ذكاء يركز على الجمال" : "Beauty-Focused Intelligence",
      desc: isRTL
        ? "مصمم خصيصًا للتوافق مع مكياج الوجه، وليس الموضة العامة."
        : "Built specifically for facial makeup compatibility, not generic fashion.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "بدون تطبيق" : "No App Required",
      desc: isRTL
        ? "تجربة سلسة تعتمد على المتصفح وتعمل على جميع الأجهزة."
        : "Seamless browser-based experience that works on all devices.",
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
            ? "اكتشف المكياج المناسب المدعوم بملامح الوجه"
            : "Discover The Right Makeup Powered By Face Features"
        }
        description={
          isRTL
            ? "محرك توصيات ذكي يحلل بنية الوجه، والشكل، والملامح الفريدة لاقتراح منتجات المكياج الأكثر ملاءمة."
            : "A smart recommendation engine that analyzes facial structure, shape, and unique features to suggest the most suitable makeup products."
        }
        imageUrl="/images/gate/ai-tech/face-match/1.png" // Update placeholder
        gateName={isRTL ? "مطابقة الوجه بالذكاء الاصطناعي" : "AI Face Match"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على مطابقة الوجه بالذكاء الاصطناعي"
            : "Overview Of The AI Face Match"
        }
        what={
          isRTL
            ? "مطابقة الوجه بالذكاء الاصطناعي هي محلل وجه يركز خصيصًا على المكياج. يقوم بمسح وجه المستخدم عبر الكاميرا الحية، ويكشف شكل الوجه والمعالم الرئيسية (عظام الخد، العيون، الشفاه، إلخ)، ويوصي بمنتجات المكياج التي تعزز وتبرز كل ميزة."
            : "AI Face Match is an AI Face Analyzer focused specifically on makeup. It scans the user’s face via live camera, detects facial shape and key landmarks (cheekbones, eyes, lips, etc.), and recommends makeup products that enhance each feature."
        }
        why={
          isRTL
            ? "غالبًا ما يشعر العملاء بالإرهاق عند اختيار المنتجات المناسبة لملامحهم الفريدة، خاصة عبر الإنترنت. تسد تقنية مطابقة الوجه هذه الفجوة من خلال تقديم إرشادات بمستوى الخبراء، مما يساعد المستخدمين على الشعور بالرؤية والفهم والدعم. هذا يبني الثقة ويحسن بشكل كبير كلاً من التحويل والرضا."
            : "Customers often feel overwhelmed choosing the right products for their unique features, especially online. AI Face Match bridges this gap by offering expert-level guidance, helping users feel seen, understood, and supported. This builds trust and dramatically improves both conversion and satisfaction."
        }
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "كشف ملامح الوجه بالذكاء الاصطناعي"
              : "AI-Powered Facial Feature Detection",
            description: isRTL
              ? "يحلل عظام الخد، شكل الشفاه، الحواجب، العيون، خط الفك، والمزيد في ثوانٍ."
              : "Analyzes cheekbones, lip shape, brows, eyes, jawline, and more in seconds.",
          },
          {
            title: isRTL
              ? "ذكاء يركز على المكياج"
              : "Makeup-Focused Intelligence",
            description: isRTL
              ? "مبني خصيصًا لعلامات التجميل. مدرب على توافق مكياج الوجه، وليس الموضة العامة أو الإكسسوارات."
              : "Built specifically for beauty brands. Trained on facial makeup compatibility, not generic fashion or accessories.",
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
              ? "اقتراحات منتجات مخصصة"
              : "Personalized Product Suggestions",
            description: isRTL
              ? "يوصي بمنتجات المكياج التي تتطابق مع هندسة وجه المستخدم."
              : "Recommends makeup items that match the user's facial geometry.",
          },
          {
            title: isRTL ? "لا يتطلب تطبيق" : "No App Required",
            description: isRTL
              ? "يعتمد على المتصفح، بدون تطبيقات، ويعمل بسلاسة على الهاتف المحمول، وسطح المكتب، والأجهزة اللوحية."
              : "Browser-based, app-free, works smoothly on mobile, desktop, and tablets.",
          },
          {
            title: isRTL
              ? "تكامل سلس مع الكتالوج"
              : "Seamless Catalog Integration",
            description: isRTL
              ? "يتصل مباشرة بوحدات التخزين (SKUs) الخاصة بمنتجاتك لتسوق سهل."
              : "Connects directly with your product SKUs for effortless shopping.",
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
        image="/images/gate/ai-tech/face-match/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "مطابقة الوجه" : "AI Face Match"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مصممة لعلامات التجميل، وتجار التجزئة لمستحضرات التجميل، ومنصات التجارة الإلكترونية التي ترغب في مساعدة العملاء على اكتشاف منتجات المكياج الأنسب لملامح وجوههم الفريدة وأسلوبهم الشخصي."
            : "Built for beauty brands, cosmetic retailers, and e-commerce platforms that want to help customers discover makeup products best suited to their unique facial features and personal style."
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
