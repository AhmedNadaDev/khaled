import React from "react";

export interface SuiteLineFeature {
  id: number | string;
  title: string;
  description: string;
  color: string;
  position: "left" | "right" | string;
}

interface SpaceVisualizationSuiteLinesProps {
  /** Title override */
  title?: string;
  features?: SuiteLineFeature[];
  imageSrc?: string;

  dict?: {
    gates?: {
      spaceVisualization?: {
        suiteLines?: {
          title: string;
          features: SuiteLineFeature[];
        };
      };
    };
  };
  locale?: string;
}

export default function SpaceVisualizationSuiteLines({
  title: propTitle,
  features: propFeatures,
  imageSrc: propImageSrc,
  dict,
  locale,
}: SpaceVisualizationSuiteLinesProps) {
  const isRTL = locale === "ar";

  // Default / Fallback Data
  const fallbackData = {
    title: "Why Choose Space Visualization Suite For Your Platform?",
    features: [
      {
        id: 1,
        title: "Immersive Engagement",
        description: "Customers explore spaces as if they're really there",
        color: "#A44C58",
        position: "left",
      },
      {
        id: 2,
        title: "Smarter Decisions",
        description: "Realistic previews eliminate hesitation",
        color: "#F79109",
        position: "right",
      },
      {
        id: 3,
        title: "Reduced Costs",
        description: "No need for physical demo rooms or staged spaces",
        color: "#05C76C",
        position: "left",
      },
      {
        id: 4,
        title: "Boost Conversions",
        description: "Confident buyers move from browsing to purchase faster",
        color: "#62B5D1",
        position: "right",
      },
      {
        id: 5,
        title: "Easy Integration",
        description: "Works across e-commerce platforms, apps, and websites",
        color: "#FFF200",
        position: "left",
      },
      {
        id: 6,
        title: "Stronger Brand Loyalty",
        description:
          "Memorable, future-ready experiences encourage repeat engagement",
        color: "#A44C58",
        position: "right",
      },
    ],
  };

  const dictData = dict?.gates?.spaceVisualization?.suiteLines;

  const title = propTitle || dictData?.title || fallbackData.title;
  const features = propFeatures || dictData?.features || fallbackData.features;
  const imageSrc = propImageSrc || "/images/home-red.png";

  const FeatureItem = ({ feature }: { feature: SuiteLineFeature }) => {
    const isLeft = feature.position === "left";
    const color = feature.color;

    return (
      <div
        className={`relative mb-4 grid items-start pb-4 sm:mb-6 sm:pb-5 lg:mb-8 grid-cols-2`}
      >
        {/* Content */}
        <div
          className={`text-start ${
            isLeft
              ? "col-start-1 justify-self-start text-start"
              : "mx-2 max-w-sm col-start-2 justify-self-start"
          }`}
        >
          <div className="rounded-lg bg-transparent p-2 sm:p-3 lg:p-4">
            <h3 className="font-oxanium mb-1 text-sm leading-tight font-semibold text-white sm:mb-2 sm:text-xl">
              {feature.title}
            </h3>
            <p className="font-montserrat text-xs leading-relaxed text-white sm:text-base lg:text-lg">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Horizontal line to center (desktop) */}
        <div
          className={`absolute bottom-0 h-px ${
            isLeft ? "right-1/2 left-0 rtl:right-0 rtl:left-1/2" : "right-0 left-1/2 rtl:right-1/2 rtl:left-0"
          }`}
          style={{ backgroundColor: color }}
        />

        {/* Dot at center (desktop) */}
        <div
          className="absolute bottom-0 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{ backgroundColor: color }}
        />

        {/* Mobile: left-aligned mini timeline under content */}
        <div
          className="absolute right-auto bottom-0 left-4 h-px w-20 sm:left-6 sm:w-24 lg:left-8 hidden"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute bottom-0 left-4 z-20 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full sm:left-6 sm:h-3.5 sm:w-3.5 lg:left-8 hidden"
          style={{ backgroundColor: color }}
        />
      </div>
    );
  };

  return (
    <div className={`relative min-h-screen overflow-hidden bg-[#0d0306]`}>
      {/* Background Gradients */}
      {/* <div className="absolute top-0 left-0 z-10 h-24 w-full bg-gradient-to-b from-black via-black to-transparent" /> */}
      {/* <div className="absolute bottom-0 left-0 z-10 h-24 w-full bg-gradient-to-t from-black via-black to-transparent" /> */}

      {/* Blue Glow Effect */}
      <div className="bg-congress-blue absolute bottom-20 left-1/2 h-64 w-96 -translate-x-1/2 transform rounded-full opacity-75 blur-[200px]" />

      <div className="relative z-10 sm:container mx-auto px-4 py-8 sm:py-12 lg:py-24">
        {/* Main Heading */}
        <div className="mb-6 text-center sm:mb-8 lg:mb-12">
          <h1 className="font-oxanium text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            {title}
          </h1>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center justify-center gap-6 sm:gap-8 lg:flex-row lg:gap-16">
          {/* Features Timeline - Left Side */}
          <div className="w-full max-w-4xl lg:w-1/2">
            <div className="relative py-2 sm:py-3 lg:py-4">
              {/* Central timeline axis */}
              <div className="absolute top-0 bottom-0 left-1/2  w-[3px] bg-gradient-to-b from-orange-500 to-teal-400 opacity-15" />
              {/* Mobile left axis */}
              <div className="absolute top-0 bottom-0 left-4 w-[3px] bg-gradient-to-b from-orange-500 to-teal-400 sm:left-6 lg:left-8 hidden" />

              {features.map((feature, index) => (
                <FeatureItem key={feature.id || index} feature={feature} />
              ))}
            </div>
          </div>

          {/* Product Image - Right Side */}
          <div className="w-full h-full max-w-lg lg:w-1/2">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={imageSrc}
                alt="Space visualization showcase"
                className="h-full w-full object-contain"
                style={{
                  aspectRatio: "333/500",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                  WebkitMaskComposite: "intersect",
                  maskImage:
                    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              />

              {/* Additional gradient overlays */}
              {/* <div className="absolute top-0 right-0 h-16 w-1/3 bg-gradient-to-b from-black to-transparent opacity-50 sm:h-20 lg:h-24" /> */}
              {/* <div className="absolute right-0 bottom-0 h-16 w-1/3 bg-gradient-to-t from-black to-transparent opacity-50 sm:h-20 lg:h-24" /> */}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Background Elements */}
      {/* <div className="absolute top-0 right-0 h-24 w-full rotate-1 transform bg-gradient-to-b from-black to-transparent lg:w-1/2" /> */}
      {/* <div className="absolute bottom-0 left-0 h-24 w-full -rotate-1 transform bg-gradient-to-t from-black to-transparent lg:w-1/2" /> */}
    </div>
  );
}
