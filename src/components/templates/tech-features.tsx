"use client";

import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
}

function FeatureCard({ title, description, className }: FeatureCardProps) {
  return (
    // two different rows design for feature cards
    <div
      className={cn(
        "flex min-w-80 md:mt-[120px]  flex-col items-center justify-center gap-3  rounded-xl p-3 text-center sm:gap-4 sm:p-4 lg:items-start lg:text-start",
        className,
      )}
    >
      <div className="flex w-full flex-col items-center gap-2 lg:items-start">
        <h3 className="font-montserrat w-full text-base leading-[1.5] font-semibold text-[#FAFAFA] md:text-xl">
          {title}
        </h3>
        <p className="font-montserrat w-full text-sm leading-[1.5] font-normal text-[#E6E6E6] md:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

interface TechFeaturesProps {
  customTitle?: string;
  image?: string;
  customTitleBackground?: string;
  paddedColumn?: "left" | "right";
  rightColumnFeatures?: Array<{
    title: string;
    description: string;
  }>;
  leftColumnFeatures?: Array<{
    title: string;
    description: string;
  }>;
  dict: {
    techFeatures: {
      title: string;
      defaultLeftFeatures: Array<{
        title: string;
        description: string;
      }>;
      defaultRightFeatures: Array<{
        title: string;
        description: string;
      }>;
    };
  };
  locale: string;
}

export default function TechFeatures({
  image,
  rightColumnFeatures: customRightFeatures,
  leftColumnFeatures: customLeftFeatures,
  dict,
  locale,
  customTitleBackground,
  paddedColumn = "right",
}: TechFeaturesProps) {
  const isRTL = locale === "ar";

  const leftColumnFeatures =
    customLeftFeatures || dict.techFeatures.defaultLeftFeatures || [];
  const rightColumnFeatures =
    customRightFeatures || dict.techFeatures.defaultRightFeatures || [];

  const displayTitle = dict.techFeatures.title;

  const defaultBackground =
    "linear-gradient(90deg, rgba(22, 31, 54, 1) 0%, rgba(27, 74, 130, 1) 50%, rgba(22, 31, 54, 1) 100%)";
  const titleBackground = customTitleBackground || defaultBackground;

  return (
    <div className="relative mb-10 sm:mb-20 min-h-dvh">
      <h1
        className="font-oxanium absolute top-10 left-1/2 -translate-x-1/2 text-center text-5xl leading-none font-bold tracking-[-0.02em] sm:text-7xl md:text-8xl lg:-top-7 lg:text-9xl xl:text-[12rem] 2xl:text-[220px]"
        style={{
          background: titleBackground,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {displayTitle}
      </h1>
      <div className="flex min-h-dvh   items-center justify-center">
        <div className="relative z-10 mx-10   flex w-full flex-col items-center justify-end gap-4 sm:gap-6 lg:flex-row lg:gap-12">
          <div>
            <div
              className={cn(
                "relative top-10 sm:top-20 mx-2 mt-7 flex w-full max-w-4xl flex-col gap-4 sm:gap-6 md:gap-8 lg:mx-8 lg:flex-row lg:gap-12",
                isRTL && "lg:flex-row-reverse",
              )}
            >
              {/* LEFT COLUMN */}
              <div
                className={cn(
                  "flex w-full  flex-col gap-4 sm:gap-6 md:gap-8 lg:w-1/2 lg:gap-12",
                  paddedColumn === "left" && "lg:pt-12",
                )}
              >
                {leftColumnFeatures.length > 0 ? (
                  leftColumnFeatures.map((feature, index) => (
                    <FeatureCard
                      key={index}
                      title={feature.title}
                      description={feature.description}
                    />
                  ))
                ) : (
                  <div className="text-white">No features available</div>
                )}
              </div>

              {/* RIGHT COLUMN */}
              <div
                className={cn(
                  "flex w-full mt-[40px] sm:mt-[70px] flex-col gap-4 sm:gap-6 md:gap-8 lg:w-1/2 lg:gap-12",
                  paddedColumn === "right" && "lg:pt-12",
                )}
              >
                {rightColumnFeatures.length > 0 ? (
                  rightColumnFeatures.map((feature, index) => (
                    <FeatureCard
                      key={index}
                      title={feature.title}
                      description={feature.description}
                      className={cn(
                        index === 0 && "pt-0 pb-2 sm:pb-4",
                        index === 2 && "pt-2 pb-0 sm:pt-4",
                      )}
                    />
                  ))
                ) : (
                  <div className="text-white">No features available</div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "absolute top-30 hidden h-full w-full lg:block lg:max-h-[700px] lg:max-w-[400px]",
            isRTL ? "right-40" : "left-40",
          )}
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl">
            <div
              className="h-full w-full rounded-xl opacity-60 shadow-[0_0_50px_10px_rgba(0,0,0,0.7)] lg:opacity-80"
              style={{
                background: `url('${image || "/images/Fire.png"}') center/cover no-repeat`,
                mixBlendMode: "lighten",
                transform: isRTL ? "scaleX(-1)" : "scaleX(1)",
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                WebkitMaskComposite: "intersect",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
