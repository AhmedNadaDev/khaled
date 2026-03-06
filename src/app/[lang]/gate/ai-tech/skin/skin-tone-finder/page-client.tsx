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
      title: isRTL ? "إلغاء التخمين" : "Eliminates Guesswork",
      desc: isRTL
        ? "لا مزيد من شراء الدرجة الخاطئة عبر الإنترنت."
        : "No more buying the wrong shade online.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تقليل المرتجعات" : "Reduces Returns",
      desc: isRTL
        ? "المطابقات غير الدقيقة هي سبب رئيسي للإرجاع؛ هذا يحلها."
        : "Inaccurate matches are a top reason for returns; this solves it.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تجربة شاملة" : "Inclusive Experience",
      desc: isRTL
        ? "يلبي احتياجات كل لون بشرة بدقة."
        : "Caters to every unique skin tone with precision.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "تعزيز الثقة" : "Boosts Confidence",
      desc: isRTL
        ? "يشتري العملاء بثقة عندما يعلمون أن الدرجة مطابقة علمياً."
        : "Customers buy confidently knowing the shade is scientifically matched.",
    },
    {
      icon: MessageCircleHeart,
      title: isRTL ? "جمال مخصص" : "Personalized Beauty",
      desc: isRTL
        ? "يقدم تجربة تسوق مصممة خصيصاً للفرد."
        : "Delivers a shopping experience tailored to the individual.",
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
            ? "التطابق المثالي للدرجة مع اكتشاف لون البشرة بالذكاء الاصطناعي"
            : "The Perfect Shade Match With AI-Powered Skin Tone Detection"
        }
        description={
          isRTL
            ? "مع مكتشف لون البشرة بالذكاء الاصطناعي، يمكن للعملاء اكتشاف لون بشرتهم الدقيق في ثوانٍ."
            : "With AI Skin Tone Finder, customers can discover their exact skin tone in seconds"
        } //
        imageUrl="/images/gate/ai-tech/skin-tone-finder/1.png"
        gateName={isRTL ? "مكتشف لون البشرة" : "AI Skin Tone Finder"}
        gateType={isRTL ? "تقنية" : "Tech"}
        gateColor="#1DE4D0"
        dict={dict}
        locale={routeLocale}
      />

      <Overview3DViewTech
        locale={routeLocale}
        title={
          isRTL
            ? "نظرة عامة على مكتشف لون البشرة بالذكاء الاصطناعي"
            : "Overview Of AI Skin Tone Finder"
        }
        what={
          isRTL
            ? "أداة افتراضية ذكية تستخدم رؤية الكمبيوتر وخوارزميات التعلم العميق لمسح واكتشاف لون البشرة الفريد للمستخدم عبر الكاميرا الحية. بناءً على هذه البيانات، توصي بالمنتجات المناسبة من كتالوج علامتك التجارية."
            : "An intelligent virtual tool that uses computer vision and deep-learning algorithms to scan and detect a user’s unique skin tone through a live camera. Based on this data, it recommends suitable products from your brand catalog."
        } //
        why={
          isRTL
            ? "يعد اختيار الدرجة الصحيحة أحد أكبر نقاط الألم في تجارة مستحضرات التجميل الإلكترونية. تؤدي المطابقات غير الدقيقة إلى عدم رضا العملاء وإرجاع المنتجات. من خلال القضاء على التخمين، تعمل هذه التقنية على تحسين ثقة التسوق وتساعد علامتك التجارية على تقديم تجارب جمال شاملة ومخصصة."
            : "Selecting the right shade is one of the biggest pain points in beauty e-commerce. Inaccurate matches lead to customer dissatisfaction and product returns. By eliminating guesswork, this technology improves shopping confidence and helps your brand deliver inclusive, personalized beauty experiences"
        } //
      />

      <TechFeatures
        locale={routeLocale}
        image="/images/gate/ai-tech/fire.png"
        leftColumnFeatures={[
          {
            title: isRTL
              ? "كشف لون البشرة في الوقت الفعلي"
              : "Real-Time Skin Tone Detection",
            description: isRTL
              ? "يمسح ويحدد لون البشرة بدقة باستخدام الذكاء الاصطناعي."
              : "Scans and identifies skin tone accurately using AI.",
          },
          {
            title: isRTL
              ? "شامل لجميع أنواع البشرة"
              : "Inclusive for All Complexions",
            description: isRTL
              ? "مدرب على مجموعات بيانات متنوعة للتعرف والاستجابة بدقة لجميع ألوان البشرة."
              : "Trained on diverse datasets to recognize and respond accurately to all skin tones.",
          },
          {
            title: isRTL
              ? "يتكامل مع كتالوج منتجاتك"
              : "Integrates with Your Product Catalog",
            description: isRTL
              ? "يتصل بمخزونك لعرض المطابقات المتاحة فقط، مما يعزز التحويلات."
              : "Connects to your inventory to show only available matches, boosting conversions.",
          },
        ]}
        rightColumnFeatures={[
          {
            title: isRTL
              ? "مطابقة المنتجات بالذكاء الاصطناعي"
              : "AI-Driven Product Matching",
            description: isRTL
              ? "يوصي بأفضل المنتجات المطابقة بناءً على تحليل اللون."
              : "Recommends best-matching products based on tone analysis.",
          },
          {
            title: isRTL ? "متوافق مع أجهزة متعددة" : "Multi-Device Compatible",
            description: isRTL
              ? "يعمل عبر الهاتف المحمول، والجهاز اللوحي، وسطح المكتب، ولا يتطلب تطبيقًا."
              : "Works across mobile, tablet, desktop, no app required.",
          },
          {
            title: isRTL ? "معالجة بيانات آمنة" : "Secure Data Handling",
            description: isRTL
              ? "يضمن معالجة جميع بيانات بشرة المستخدم بأمان وخصوصية، وفقًا للمعايير العالمية."
              : "Ensures all user skin data is processed safely and privately, compliant with global standards.",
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
        image="/images/gate/ai-tech/skin-tone-finder/2.png"
        Data={benefitsData}
      />

      <TechCTA
        className="py-5"
        techName={isRTL ? "مكتشف لون البشرة" : "Skin Tone Finder"}
        title={
          isRTL
            ? "لمن تم بناء هذه التكنولوجيا؟"
            : "Who Is This Technology Built For?"
        }
        description={
          isRTL
            ? "مبني لعلامات التجميل، وتجار التجزئة لمستحضرات التجميل، وشركات العناية بالبشرة، ومنصات التجارة الإلكترونية التي ترغب في مساعدة العملاء في العثور على مطابقات منتجاتهم المثالية بدقة وثقة."
            : "Built for beauty brands, cosmetic retailers, skincare companies, and e-commerce platforms that want to help customers find their perfect product matches with accuracy and confidence."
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
