import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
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

export default function TechFeaturesLipPlump({
  image,
  dict,
  locale,
}: {
  image?: string;
  dict: any;
  locale?: string;
}) {
  const isRTL = locale === "ar";

  // Use dictionary data if available, otherwise fallback to hardcoded values
  const featuresData = dict?.lipPlump?.techFeaturesLipPlump || {
    title: "Features",
    leftColumnFeatures: [
      {
        title: "True-to-life Preview of Fuller lips",
        description:
          "Gives users a realistic preview with a splash of custom color – driving confident purchase decisions.",
      },
      {
        title: "Real-Time Lip Analysis & Effect Application",
        description:
          "Precisely detects natural lip contours to apply plumping, augmentation, color & texture effects with expert accuracy.",
      },
      {
        title: "Multiple Input Options",
        description:
          "Works with live camera feed, uploaded photos, or short videos.",
      },
    ],
    rightColumnFeatures: [
      {
        title: "Seamless Simulation with Zero Lag",
        description:
          "Instant, smooth rendering for an engaging experience across all devices.",
      },
      {
        title: "Universal Skin Tone & Lighting Adaptation",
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

  const leftColumnFeatures = featuresData.leftColumnFeatures;
  const rightColumnFeatures = featuresData.rightColumnFeatures;

  return (
    <div
      className={`relative min-h-screen overflow-hidden bg-[#0C111D] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        direction: isRTL ? "rtl" : "ltr",
        textAlign: isRTL ? "right" : "left",
      }}
    >
      {/* Mobile Background Image */}
      <div className="absolute inset-0 z-0 h-full w-full lg:hidden">
        <div
          className="h-full w-full opacity-60"
          style={{
            backgroundImage: `url('${image || "/images/Fire.png"}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-[#0C111D]/60" />
      </div>

      {/* Main Content Container */}
      <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-24">
        <div className="relative z-20 flex w-full max-w-7xl flex-col items-center justify-end gap-6 lg:flex-row lg:gap-12">
          {/* Content Columns */}
          <div>
            <h1
              className={`font-oxanium text-center text-6xl leading-none font-bold tracking-[-0.02em] sm:text-8xl md:text-9xl ${isRTL ? "lg:text-right" : "lg:text-left"} lg:text-[12rem] xl:text-[13.75rem]`}
              style={{
                background:
                  "linear-gradient(90deg, rgba(22, 31, 54, 0.40) 0%, rgba(27, 74, 130, 0.40) 51.38%, rgba(22, 31, 54, 0.40) 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {featuresData.title}
            </h1>
            <div
              className={`flex w-full max-w-4xl flex-col gap-8 lg:flex-row lg:gap-12 ${isRTL ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Left Column */}
              <div className="flex w-full flex-col gap-8 lg:w-1/2 lg:gap-12">
                {leftColumnFeatures.map((feature, index) => (
                  <FeatureCard
                    key={index}
                    title={feature.title}
                    description={feature.description}
                    className={
                      index === 0 ? "pt-0 pb-4" : index === 2 ? "pt-4 pb-0" : ""
                    }
                  />
                ))}
              </div>

              {/* Right Column */}
              <div className="flex w-full flex-col gap-8 lg:w-1/2 lg:gap-12 lg:pt-16">
                {rightColumnFeatures.map((feature, index) => (
                  <FeatureCard
                    key={index}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fire Background Image */}
        <div
          className={`absolute top-0 hidden h-full w-full lg:block lg:w-[600px] ${isRTL ? "right-0" : "left-0"}`}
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

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              background: isRTL
                ? "linear-gradient(90deg, rgba(12, 17, 29, 0.00) 0%, rgba(12, 17, 29, 0.00) 10.32%, rgba(12, 17, 29, 0.00) 50%, rgba(12, 17, 29, 0.02) 89.05%, #0C111D 100%)"
                : "linear-gradient(270deg, rgba(12, 17, 29, 0.00) 0%, rgba(12, 17, 29, 0.00) 10.32%, rgba(12, 17, 29, 0.00) 50%, rgba(12, 17, 29, 0.02) 89.05%, #0C111D 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
