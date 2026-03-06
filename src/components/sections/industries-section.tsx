"use client";

import { useState } from "react";

const industries = [
  {
    id: "real-estate",
    bg: "/images/services/technologies/industry1.png",
    title: { en: "Real Estate", ar: "العقارات" },
    description: {
      en: "Our team develops bespoke AR and VR property visualization tools that align with your sales process. Each solution is engineered around your business.",
      ar: "يقوم فريقنا بتطوير أدوات تصور عقاري مخصصة بالواقع المعزز والواقع الافتراضي تتوافق مع عملية المبيعات الخاصة بك. تم تصميم كل حل خصيصًا لعملك.",
    },
  },
  {
    id: "education",
    bg: "/images/services/technologies/industry2.png",
    title: { en: "Education", ar: "التعليم" },
    description: {
      en: "We create personalized AR and VR learning environments designed for your specific teaching methods. Whether academic or corporate.",
      ar: "نبتكر بيئات تعليمية مخصصة بالواقع المعزز والواقع الافتراضي مصممة لأساليب التدريس الخاصة بك، سواء كانت أكاديمية أو للشركات.",
    },
  },
  {
    id: "tourism",
    bg: "/images/services/technologies/industry3.png",
    title: { en: "Tourism", ar: "السياحة" },
    description: {
      en: "We create AR navigation apps and VR discovery platforms tailored to your destination, brand, and visitor experience.",
      ar: "نصمم تطبيقات ملاحة بالواقع المعزز ومنصات استكشاف بالواقع الافتراضي مصممة خصيصًا لوجهتك وعلامتك التجارية وتجربة الزوار.",
    },
  },
  {
    id: "entertainment",
    bg: "/images/services/technologies/industry4.png",
    title: { en: "Entertainment", ar: "الترفيه" },
    description: {
      en: "We craft unique technologies built around your vision. From gaming mechanics to interactive storytelling, we develop experiences no off-the-shelf tool can deliver.",
      ar: "نصنع تقنيات فريدة مبنية على رؤيتك. من آليات الألعاب إلى السرد القصصي التفاعلي، نطور تجارب لا يمكن لأي أداة جاهزة تقديمها.",
    },
  },
  {
    id: "healthcare",
    bg: "/images/services/technologies/industry5.png",
    title: { en: "Healthcare", ar: "الرعاية الصحية" },
    description: {
      en: "Revolutionizing patient care and medical training with immersive AR and VR simulations that improve outcomes and precision.",
      ar: "إحداث ثورة في رعاية المرضى والتدريب الطبي من خلال محاكاة غامرة بالواقع المعزز والواقع الافتراضي تحسن النتائج والدقة.",
    },
  },
];

interface IndustriesSectionProps {
  locale: string;
}

export default function IndustriesSection({ locale }: IndustriesSectionProps) {
  const [activeId, setActiveId] = useState("real-estate");
  const isRtl = locale === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="bg-[url('/images/services/technologies/industriesBg.png')] bg-cover bg-center pb-20"
    >
      <h2 className="font-oxanium pt-20 pb-16 text-center text-3xl font-semibold text-white md:text-4xl">
        {isRtl ? "الصناعات التي نخدمها" : "Industries We Serve"}
      </h2>

      {/* Main Container:
         - lg:flex-row: Horizontal layout on desktop
         - lg:h-[500px]: Fixed height on desktop
      */}
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-4 px-4 lg:h-[500px] lg:flex-row xl:px-0">
        {industries.map((item) => {
          const isActive = activeId === item.id;

          return (
            <div
              key={item.id}
              onClick={() => setActiveId(item.id)}
              /* Updated Class Logic:
                 - Added 'overflow-hidden' to prevent content spilling during animation.
                 - Replaced fixed width (w-[500px]) with flex-grow ratios (flex-[3.5] vs flex-[1]).
                 - This ensures the items fill the available space perfectly without breaking layout.
              */
              className={`relative cursor-pointer overflow-hidden rounded-[25px] bg-cover bg-center transition-all duration-500 ease-in-out ${
                isActive
                  ? "h-[400px] lg:h-full lg:flex-[3.5]" // Active: Takes up 3.5x space
                  : "h-[80px] lg:h-full lg:flex-[1]" // Inactive: Takes up 1x space
              } w-full`}
              style={{
                backgroundImage: `url(${item.bg})`,
              }}
            >
              {/* Overlay Layer */}
              <div
                className={`absolute inset-0 transition-colors duration-500 ${
                  isActive
                    ? "bg-gradient-to-b from-transparent via-transparent to-[#0C111D]/90"
                    : "bg-[#1FEE61]/20 hover:bg-[#1FEE61]/10"
                }`}
              />

              {/* Content Layer */}
              <div
                className={`absolute start-0 bottom-0 w-full p-6 text-start transition-opacity duration-500 md:p-8 ${
                  isActive ? "opacity-100 delay-200" : "opacity-0"
                }`}
              >
                {/* Added whitespace-nowrap to title to prevent ugly wrapping during transition */}
                <h3 className="font-oxanium mb-2 text-2xl font-semibold whitespace-nowrap text-white capitalize md:text-4xl">
                  {isRtl ? item.title.ar : item.title.en}
                </h3>
                <p className="font-montserrat max-w-full text-sm leading-relaxed font-medium text-gray-200 md:max-w-[450px] md:text-base">
                  {isRtl ? item.description.ar : item.description.en}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
