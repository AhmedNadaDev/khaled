import React from "react";

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  color: string;
  position: "left" | "right";
}

interface SuiteLinesProps {
  title: string;
  features: FeatureItem[];
  image: string;
  locale?: string;
}

export default function SuiteLines({
  title,
  features,
  image,
  locale = "en",
}: SuiteLinesProps) {
  const isRTL = locale === "ar";

  const FeatureItem = ({ feature }: { feature: FeatureItem }) => {
    // In RTL mode, swap 'left' and 'right' logic visually if needed,
    // but the grid placement logic below handles the structural swap.
    const isLeft = feature.position === "left";
    const color = feature.color;

    return (
      <div
        className={`relative mb-8 grid grid-cols-2 items-start pb-6 sm:mb-12 sm:pb-8 lg:mb-16 lg:grid-cols-2`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Content */}
        <div
          className={`text-center ${
            isLeft
              ? "col-start-1 justify-self-start text-end"
              : "col-start-2 justify-self-start text-start"
          } max-w-sm`}
        >
          <div className="rounded-lg bg-transparent p-3 text-start sm:p-4 lg:p-5">
            <h3 className="font-oxanium mb-1 text-base leading-tight font-semibold sm:font-bold text-white sm:mb-2 sm:text-xl lg:text-2xl">
              {feature.title}
            </h3>
            <p className="font-montserrat text-xs leading-relaxed sm:font-semibold text-white sm:text-base lg:text-lg">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Horizontal line to center (desktop) */}
        <div
          className={`absolute bottom-0 h-px block ${
            isLeft ? "right-1/2 left-0 rtl:right-0 rtl:left-1/2" : "right-0 left-1/2 rtl:right-1/2 rtl:left-0"
          }`}
          style={{ backgroundColor: color }}
        />

        {/* Dot at center (desktop) */}
        <div
          className="absolute bottom-0 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full block"
          style={{ backgroundColor: color }}
        />

        {/* Mobile: left-aligned mini timeline under content */}
        <div
          className={`absolute bottom-0 h-px w-20 sm:w-24 hidden ${
            isRTL
              ? "right-4 left-auto sm:right-6"
              : "right-auto left-4 sm:left-6"
          }`}
          style={{ backgroundColor: color }}
        />
        <div
          className={`absolute bottom-0 z-20 h-3 w-3 translate-y-1/2 rounded-full sm:h-3.5 sm:w-3.5 hidden ${
            isRTL
              ? "right-4 left-auto translate-x-1/2 sm:right-6"
              : "right-auto left-4 -translate-x-1/2 sm:left-6"
          }`}
          style={{ backgroundColor: color }}
        />
      </div>
    );
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background Gradients */}
      <div className="absolute bottom-0 left-0 z-10 h-24 w-full" />

      {/* Glow Effect */}
      <div className="bg-congress-blue absolute bottom-20 left-1/2 h-64 w-96 -translate-x-1/2 transform rounded-full opacity-75 blur-[200px]" />

      <div className="relative z-20 container mx-auto px-4 py-8 sm:py-12 lg:py-24">
        {/* Main Heading */}
        <div className="mb-8 text-center sm:mb-12 lg:mb-20">
          <h1 className="font-oxanium mx-auto max-w-4xl text-2xl sm:text-4xl leading-tight font-semibold tracking-tight text-white">
            {title}
          </h1>
        </div>

        {/* Main Content */}
        <div className="flex items-center justify-center gap-6 sm:gap-8 flex-row lg:gap-16">
          {/* Features Timeline - Left Side (or Right in RTL) */}
          <div className="w-full max-w-2xl lg:w-1/2">
            <div className="relative py-4 sm:py-6 lg:py-8">
              {/* Central timeline axis */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-gradient-to-b from-orange-500 to-teal-400 opacity-15" />

              {/* Mobile axis */}
              <div
                className={`absolute top-0 bottom-0 w-[3px] bg-gradient-to-b from-orange-500 to-teal-400 opacity-15 hidden ${
                  isRTL ? "right-4 sm:right-6" : "left-4 sm:left-6"
                }`}
              />

              {features.map((feature) => (
                <FeatureItem key={feature.id} feature={feature} />
              ))}
            </div>
          </div>

          {/* Product Image - Right Side (or Left in RTL) */}
          <div className="w-full hidden md:block max-w-lg lg:w-1/2">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={image}
                alt={title}
                className="h-auto w-full object-contain"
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

              {/* Gradient overlays */}
              <div className="absolute top-0 right-0 h-16 w-1/3 bg-gradient-to-b from-gray-950 to-transparent opacity-50 sm:h-20 lg:h-24" />
              <div className="absolute right-0 bottom-0 h-16 w-1/3 bg-gradient-to-t from-gray-950 to-transparent opacity-50 sm:h-20 lg:h-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Additional Background Elements */}
      <div className="absolute top-0 right-0 h-24 rotate-1 transform w-1/2" />
      <div className="absolute bottom-0 left-0 h-24 -rotate-1 transform w-1/2" />
    </section>
  );
}
