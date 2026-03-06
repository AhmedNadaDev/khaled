import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
}

interface TechFeaturesHighlighterProps {
  image?: string;
  dict?: any;
  locale?: string;
  leftColumnFeatures?: Array<{ title: string; description: string }>;
  rightColumnFeatures?: Array<{ title: string; description: string }>;
}

function FeatureCard({ title, description, className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-80 flex-col items-start justify-center gap-4 rounded-xl p-4",
        className,
      )}
    >
      <div className="flex w-full flex-col items-start gap-2">
        <h3 className="font-montserrat w-full text-xl leading-[1.5] font-bold text-[#FAFAFA]">
          {title}
        </h3>
        <p className="font-montserrat w-full text-base leading-[1.5] font-normal text-[#F0F1F1]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function TechFeaturesHighlighter({
  image,
  dict,
  locale,
  leftColumnFeatures: propLeftColumnFeatures,
  rightColumnFeatures: propRightColumnFeatures,
}: TechFeaturesHighlighterProps) {
  const isRTL = locale === "ar";

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Features",
    leftColumnFeatures: [
      {
        title: "Smart Highlight Mapping",
        description:
          "Automatically detects high points of the face, cheekbones, brow bones, nose bridge, and cupid's bow, for precise application.",
      },
      {
        title: "Accurate color rendering",
        description:
          "Accurately matches every skin tone and adjusts for lighting conditions automatically.",
      },
      {
        title: "Side-by-Side Shade Comparison",
        description:
          "Lets users compare multiple shades to make informed decisions instantly.",
      },
    ],
    rightColumnFeatures: [
      {
        title: "True-to-Life Coverage Simulation",
        description: "Delivers a realistic preview of concealer coverage.",
      },
      {
        title: "Multi-Input Support",
        description:
          "Automatically adjusts to any skin tone, lighting environment, and device type for realistic results.",
      },
      {
        title: "Save & Share",
        description:
          "Users can save their augmented look or share it instantly.",
      },
    ],
  };

  // Use provided props or fallback to dictionary or fallback data
  const featuresData = dict?.highlighter?.features || fallbackData;
  const leftColumnFeatures =
    propLeftColumnFeatures ||
    featuresData.leftColumn ||
    featuresData.leftColumnFeatures ||
    [];
  const rightColumnFeatures =
    propRightColumnFeatures ||
    featuresData.rightColumn ||
    featuresData.rightColumnFeatures ||
    [];
  const title = featuresData.title;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0C111D]">
      {/* Main Content Container */}
      <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-24">
        <div className="relative z-10 flex w-full max-w-7xl flex-col items-center justify-end gap-6 lg:flex-row lg:gap-12">
          {/* Content Columns */}
          <div>
            <h1
              className="font-oxanium text-center text-6xl leading-none font-bold tracking-[-0.02em] sm:text-8xl md:text-9xl lg:text-start lg:text-[12rem] xl:text-[13.75rem]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(22, 31, 54, 0.40) 0%, rgba(27, 74, 130, 0.40) 51.38%, rgba(22, 31, 54, 0.40) 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {title}
            </h1>
            <div className="flex w-full max-w-4xl flex-col gap-8 lg:flex-row lg:gap-12">
              {/* Left Column */}
              <div className="flex w-full flex-col gap-8 lg:w-1/2 lg:gap-12">
                {leftColumnFeatures && leftColumnFeatures.length > 0 ? (
                  leftColumnFeatures.map((feature, index) => (
                    <FeatureCard
                      key={index}
                      title={feature.title}
                      description={feature.description}
                      className={
                        index === 0
                          ? "pt-0 pb-4"
                          : index === 2
                            ? "pt-4 pb-0"
                            : ""
                      }
                    />
                  ))
                ) : (
                  <div className="text-white">No features available</div>
                )}
              </div>

              {/* Right Column */}
              <div className="flex w-full flex-col gap-8 lg:w-1/2 lg:gap-12 lg:pt-16">
                {rightColumnFeatures && rightColumnFeatures.length > 0 ? (
                  rightColumnFeatures.map((feature, index) => (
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
            </div>
          </div>
        </div>

        {/* Fire Background Image */}
        <div className="absolute top-0 left-0 hidden h-full w-full lg:block lg:w-[600px]">
          <div className="relative h-full w-full overflow-hidden rounded-xl">
            <div
              className="h-full w-full rounded-xl opacity-60 shadow-[0_0_50px_10px_rgba(0,0,0,0.7)] lg:opacity-80"
              style={{
                background: `url('${image || "/images/Fire.png"}') center/cover no-repeat`,
                mixBlendMode: "lighten",
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                WebkitMaskComposite: "intersect",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              background:
                "linear-gradient(270deg, rgba(12, 17, 29, 0.00) 0%, rgba(12, 17, 29, 0.00) 10.32%, rgba(12, 17, 29, 0.00) 50%, rgba(12, 17, 29, 0.02) 89.05%, #0C111D 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
