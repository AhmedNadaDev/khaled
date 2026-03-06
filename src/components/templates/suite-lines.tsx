import React from "react";

interface FeatureItem {
  id?: number | string;
  title: string;
  description: string;
  color: string;
  position?: string;
}

interface SuiteLinesProps {
  dict?: {
    suiteLines?: {
      title: string;
      features: FeatureItem[];
    };
    features?: FeatureItem[];
  };
  locale?: string;
  title?: string;
  items?: {
    title: string;
    subtitle?: string;
    description?: string;
    color: string;
    position?: string;
  }[];
  imageSrc?: string;
}

const VERTICAL_LINE_GRADIENT =
  "linear-gradient(to bottom, #A44C58, #D67C4E, #F3B556, #F7EC6F, #7CF79D, #62B5D1)";

export default function SuiteLines({
  dict,
  locale,
  title: propTitle,
  items: propItems,
  imageSrc = "/images/gate/AI Powered Assistant/ai-glam-assistant-suite/lines.jpg",
}: SuiteLinesProps) {
  
  
  const fallbackData = {
    title: "Lips Suite Empowers Modern Beauty Brands",
    features: [
      {
        id: 1,
        title: "All-in-One Discovery",
        description: "Find, try, and love perfect lip products.",
        color: "#A44C58",
        position: "left",
      },
      {
        id: 2,
        title: "Boosts Sale",
        description: "Increases conversions and engagement.",
        color: "#7CF79D",
        position: "right",
      },
      {
        id: 3,
        title: "Fewer Returns",
        description: "Realistic previews ensure the right choice.",
        color: "#F3B556",
        position: "left",
      },
      {
        id: 4,
        title: "Drives UGC",
        description: "Encourages shareable, influencer-ready content.",
        color: "#FF13CB",
        position: "right",
      },
      {
        id: 5,
        title: "Smart Insights",
        description: "Tracks trends and user behavior.",
        color: "#7CF79D",
        position: "left",
      },
      {
        id: 6,
        title: "Easy Integration",
        description: "Works with sites, apps, and smart mirrors.",
        color: "#62B5D1",
        position: "right",
      },
    ],
  };

  const displayTitle =
    propTitle || dict?.suiteLines?.title || fallbackData.title;
  const rawFeatures =
    propItems ||
    dict?.suiteLines?.features ||
    dict?.features ||
    fallbackData.features;

  const features = rawFeatures.map((item: any) => ({
    ...item,
    description: item.description || item.subtitle || "",
  }));

  const FeatureItem = ({ feature, index }: { feature: any; index: number }) => {
    const isStart = feature.position
      ? feature.position === "left"
      : index % 2 === 0;

    const isLast = index === features.length - 1;

    const color = feature.color;

    return (
      <div
        className={`relative grid grid-cols-2 items-start pt-6 sm:pt-8 lg:grid-cols-2 ${
          isLast ? "mb-0" : "mb-10 sm:mb-12 lg:mb-16"
        }`}
      >
        <div
          className={`mx-2.5 max-w-sm text-center sm:mx-6 lg:mx-8  ${
            isStart
              ? "col-start-1 justify-self-end text-end lg:col-start-1 lg:justify-self-end lg:text-end"
              : "col-start-2 justify-self-start text-start lg:col-start-2 lg:justify-self-start lg:text-start"
          } `}
        >
          <div className="rounded-lg bg-transparent">
            <h3 className="font-oxanium mb-1 text-start text-sm leading-tight font-bold text-white sm:mb-2 sm:text-xl lg:text-2xl">
              {feature.title}
            </h3>
            <p className="font-montserrat text-start text-xs leading-relaxed text-white sm:text-base lg:text-lg">
              {feature.description}
            </p>
          </div>
        </div>

        <div
          className={`absolute top-0 block h-1 w-1/2 lg:block ${
            isStart
              ? "left-0 rtl:right-0 rtl:left-auto"
              : "right-0 rtl:right-auto rtl:left-0"
          } `}
          style={{ backgroundColor: color }}
        />

        <div
          className="absolute top-[2px] left-1/2 z-20 block h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
          style={{ backgroundColor: color }}
        />

        <div
          className="absolute top-0 left-4 h-px w-20 sm:left-6 hidden rtl:right-4 rtl:left-auto sm:rtl:right-6"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute top-0 left-4 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full sm:left-6 hidden rtl:right-4 rtl:left-auto rtl:translate-x-1/2 sm:rtl:right-6"
          style={{ backgroundColor: color }}
        />
      </div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="bg-congress-blue absolute bottom-20 left-1/2 h-64 w-96 -translate-x-1/2 transform rounded-full opacity-75 blur-[200px]" />

      <div className="relative z-20 container min-w-full px-0 py-8 sm:py-12 lg:py-24">
        <div className="mb-8 min-w-full text-center sm:mb-12 lg:mb-20">
          <h1 className="font-oxanium mx-auto max-w-5xl text-2xl leading-tight font-medium tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[60px]">
            {displayTitle} 
          </h1>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 lg:flex-row lg:gap-16">
          <div className="w-full max-w-2xl lg:w-1/2">
          {/*  if you need increase vertical => (pd)  */}
            <div className="relative pb-5 lg:ml-8"> 
              <div
                className="absolute top-0 bottom-0 left-1/2 block w-[3px] -translate-x-1/2 lg:block"
                style={{
                  background: VERTICAL_LINE_GRADIENT,
                  opacity: "40%",
                }}
              />
              <div
                className="absolute top-0 bottom-0 left-4 w-[3px] -translate-x-1/2 sm:left-6 hidden rtl:right-4 rtl:left-auto rtl:translate-x-1/2 sm:rtl:right-6"
                style={{
                  background: VERTICAL_LINE_GRADIENT,
                }}
              />

              {features.map((feature: any, index: number) => (
                <FeatureItem
                  key={feature.id || index}
                  feature={feature}
                  index={index}
                />
              ))}
            </div>
          </div>
{/* Color dodge */}
          <div className="hidden w-full max-w-2xl items-center justify-center lg:flex lg:w-1/2 lg:justify-end">
            <img
              src={imageSrc}
              alt={displayTitle}
              className="opacity-[30%] h-auto w-full -translate-y-50 translate-x-10 object-contain  "
              style={{
                mixBlendMode: "color-dodge",
                maskImage:
                  "linear-gradient(to bottom, black 60%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 60%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
