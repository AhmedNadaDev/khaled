"use client";

import { CheckCircle2, Rocket, ShieldCheck, TrendingUp } from "lucide-react";

// 1. Update Interface to allow an optional icon
interface TechBenefitsProps {
  title?: string;
  image?: string;
  showphoto?: boolean;
  toptext?: string ;
  dict?: {
    techBenefits?: {
      title: string;
      benefits: Array<{
        title: string | { en: string; ar: string };
        desc: string | { en: string; ar: string };
        icon?: any;
      }>;
    };
  };

  locale: string;
  customTitleBackground?: string;
  defaultImageClassName?: string;
  customImageClassName?: string;
  isFullWidth?: boolean;
  benefitCardBgColor?: string;
  // Update Data to allow passing an icon
  Data?: Array<{
    title: string;
    desc: string;
    icon?: any;
  }>;
}

function BenefitCard({ Icon, title, desc, benefitCardBgColor }: any) {
  // Guard clause: If Icon is still undefined for some reason, don't crash, just render null or a placeholder
  if (!Icon) return null;

  return (
    <div
      className={`my-3 w-full max-w-[491px] rounded-2xl border border-white/10 bg-gradient-to-l from-transparent from-20% py-2 ${benefitCardBgColor} to-transparent to-80% px-6 py-4 text-center backdrop-blur-md sm:px-8 sm:py-5 md:px-10 md:py-6`}
    >
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 sm:mb-4">
        <Icon className="h-6 w-6 text-white sm:h-8 sm:w-8" />
      </div>
      <h3 className="mb-2 text-base font-semibold text-white sm:mb-3 sm:text-lg">
        {title}
      </h3>
      <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">{desc}</p>
    </div>
  );
}

export default function TechBenefits({
  title,
  image,
  showphoto = false,  
  toptext,
  dict,
  locale,
  customTitleBackground,
  defaultImageClassName = "h-full w-full object-cover opacity-[70%]",
  customImageClassName,
  isFullWidth = true,
  benefitCardBgColor = "via-[#304579]/30",
  Data,
}: TechBenefitsProps) {
  const isRTL = locale === "ar";

  // 2. Define your default/fallback icons in order
  const defaultIcons = [Rocket, CheckCircle2, TrendingUp, ShieldCheck];

  const fallbackBenefits = [
    {
      title: {
        en: " Boost engagement and session duration",
        ar: " رفع التفاعل ومدة التصفح",
      },
      desc: {
        en: "The more interactive the experience, the higher the conversion potential.",
        ar: "كلما زادت تفاعلية التجربة، زادت فرص البيع.",
      },
    },
    {
      title: {
        en: " Reduce returns",
        ar: " تقليل المرتجعات",
      },
      desc: {
        en: "Accurate previews help prevent mismatched expectations post-purchase.",
        ar: "التجربة الواقعية تقلل من اختيار الإطار غير المناسب.",
      },
    },
    {
      title: {
        en: " Improve conversion rates",
        ar: " تحسين معدل التحويل",
      },
      desc: {
        en: "When customers see how it fits, they buy with confidence.",
        ar: "العميل الذي يرى الشكل النهائي بدقة... يشتري بثقة.",
      },
    },
    {
      title: {
        en: " Enrich marketing campaigns with real content",
        ar: " دعم الحملات التسويقية بمحتوى حيّ",
      },
      desc: {
        en: "High-quality, authentic visuals ready for influencer collaborations and digital ads.",
        ar: "صور وفيديوهات واقعية جاهزة لحملات المؤثرين والإعلانات.",
      },
    },
    {
      title: {
        en: " Build user trust and brand loyalty",
        ar: " بناء ولاء وثقة المستخدم",
      },
      desc: {
        en: "A personalized, tech-forward experience builds a stronger emotional connection.",
        ar: "تجربة شخصية تصنع علاقة أقوى بين المستخدم والعلامة.",
      },
    },
    {
      title: {
        en: " Actionable analytics",
        ar: " تحليلات سلوكية دقيقة",
      },
      desc: {
        en: "Gain deep insights into customer preferences and style behavior.",
        ar: "رؤية واضحة لما يفضّله المستخدمون من أشكال ومقاسات.",
      },
    },
  ];

  // 3. Determine the source data (Data prop OR dict OR fallback)
  const rawData = Data || dict?.techBenefits?.benefits || fallbackBenefits;

  // 4. SMART MERGE:
  // Map over the data. If an item has an icon, use it.
  // If not, pick one from 'defaultIcons' based on the index.
  const processedBenefits = rawData.map((item: any, index: number) => ({
    title: item.title,
    desc: item.desc,
    // Use provided icon OR fallback to defaultIcons using modulo to prevent index errors
    icon: item.icon || defaultIcons[index % defaultIcons.length],
  }));

  // 5. Create the seamless loop from the processed list
  const loopedBenefits = [
    ...processedBenefits,
    ...processedBenefits,
    ...processedBenefits,
    ...processedBenefits,
  ];

  const defaultBackground =
    "linear-gradient(90deg, rgba(22, 31, 54, 1) 0%, rgba(27, 74, 130, 1) 50%, rgba(22, 31, 54, 1) 100%)";
  const titleBackground = customTitleBackground || defaultBackground;
  const imageClassName = customImageClassName || defaultImageClassName;

  return (
    <div
      className={`bg-gray-dark-950 relative sm:min-h-screen ${isFullWidth ? "" : "max-w-[1200px] place-self-center"} flex flex-col overflow-hidden`}
    >
      <div className="mb-6 flex items-center justify-center sm:mt-20 sm:mb-0">
    
        <h1
          className={`font-oxanium flex flex-col items-center pb-5 text-center text-3xl leading-none font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[220px] ${isRTL ? "lg:text-right" : "lg:text-left"}`}
          style={{
            background: titleBackground,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
       {showphoto &&( 
          <img
           src={toptext ? toptext : "/images/ar-signal-line.png"}
            alt="360 Virtual Tours Image"
            className="h-auto w-full object-contain px-24"
          />  )}
          {isRTL ? "الفوائد" : "Benefits"}
        </h1>
      </div>

      <section className="boxed-section relative flex flex-grow items-center">
        <div className="relative z-10 mx-auto grid w-full grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 lg:px-8">
          <div className="group flex h-[600px] items-center justify-center overflow-hidden">
            <div className="flex animate-[scrollUp_10s_linear_infinite] flex-col group-hover:[animation-play-state:paused]">
              {loopedBenefits.map((b, i) => (
                <BenefitCard
                  benefitCardBgColor={benefitCardBgColor}
                  key={i}
                  Icon={b.icon} // This is now guaranteed to be defined
                  title={
                    typeof b.title === "object"
                      ? b.title[locale] || b.title.en || b.title.ar
                      : b.title
                  }
                  desc={
                    typeof b.desc === "object"
                      ? b.desc[locale] || b.desc.en || b.desc.ar
                      : b.desc
                  }
                />
              ))}
            </div>
          </div>

          <div className="relative hidden h-full w-full items-center justify-center md:flex md:h-screen">
            <div className="from-gray-dark-950/20 absolute inset-0 z-10 bg-gradient-to-l via-transparent to-transparent" />
            <img
              src={
                image ||
                "https://api.builder.io/api/v1/image/assets/TEMP/4adc9c0ae913a385a10979478ef630f632c9865d?width=1336"
              }
              alt="Cosmic background"
              className={imageClassName}
              style={{
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, transparent 0%, black 10%, black 90%, transparent 100%)",
                WebkitMaskComposite: "intersect",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-25%);
          }
        }
      `}</style>
    </div>
  );
}
