interface VisualizationTechBenefitsSectionProps {
  dict?: {
    gates?: {
      visualization?: {
        benefits?: {
          title?: string;
          subtitle?: string;
          items?: Array<{
            id?: number;
            side?: string;
            title: string;
            description: string;
            color?: string;
          }>;
        };
      };
    };
  };
  locale?: string;
}

export default function VisualizationTechBenefitsSection({
  dict,
  locale,
}: VisualizationTechBenefitsSectionProps) {
  const isRTL = locale === "ar";
  const benefitsData = dict?.gates?.visualization?.benefits?.items ?? [
    {
      id: 1,
      side: "left",
      title: "Increase Conversion Rates and Boost Sales",
      description:
        "Enhances customer confidence, engagement, and understanding, driving higher conversions and sales.",
      color: "#FD18EA",
    },
    {
      id: 2,
      side: "right",
      title: "Reduce Return Rates and Increase Profits",
      description:
        "Let customers preview products on themselves, reducing guesswork and minimizing post-purchase dissatisfaction.",
      color: "#FD18EA",
    },
    {
      id: 3,
      side: "left",
      title: "Visual Accuracy: better choices & Conversions",
      description:
        "Build trust through accurate, realistic previews that help shoppers feel great about their choices before they buy.",
      color: "#FD18EA",
    },
    {
      id: 4,
      side: "right",
      title: "Offer in Store Shopping Experiences Online",
      description:
        "Replicate the in-store experience online with 3D product views that let customers explore items in detail.",
      color: "#FD18EA",
    },
    {
      id: 5,
      side: "left",
      title: "Gain Consumer Data Insights on Preferences",
      description:
        "Track user interactions - like rotation, zoom, and time spent - revealing customer preferences for better engagement.",
      color: "#FD18EA",
    },
    {
      id: 6,
      side: "right",
      title: "Expand Reach with Engaging Digital Tools",
      description:
        "Reach global audiences through immersive, interactive solutions that captivate across platforms and cultures.",
      color: "#FD18EA",
    },
  ];

  const benefits = benefitsData.map((item, index) => ({
    id: item.id ?? index + 1,
    side: item.side ?? (index % 2 === 0 ? "left" : "right"),
    title: item.title,
    description: item.description,
    color: item.color ?? "#FD18EA",
  }));

  return (
    <section className="bg-[#0D0009] px-4 py-16">
      <div className="mx-auto">
        {/* Header */}
        <div className="mb-10 sm:mb-12 text-center">
          <h2 className="mb-6 text-center text-2xl sm:text-3xl font-[600] tracking-tight text-white lg:text-4xl">
            <span className="text-[#fb5de9]">
              {dict?.gates?.visualization?.benefits?.title?.split(" ")[0] ??
                "Benefits"}
            </span>{" "}
            {dict?.gates?.visualization?.benefits?.title
              ?.split(" ")
              .slice(1)
              .join(" ") ?? "For Your Business"}
          </h2>
          <p className="mx-auto max-w-6xl text-center text-sm sm:text-base font-[400] text-white/80 lg:text-xl">
            {dict?.gates?.visualization?.benefits?.subtitle ??
              "Deliver hyper-personalized journeys that reduce hesitation, inspire discovery, and keep customers coming back."}
          </p>
        </div>

        {/* Mobile Timeline Layout */}
        <div className="relative lg:hidden">
          {/* Left Timeline */}
          <div className="absolute top-0 bottom-0 start-2 w-1 bg-[#FD18EA]"></div>

          {/* Benefits - Mobile */}
          <div className="space-y-8">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="flex lg:gap-4">
                {/* Timeline Circle */}
                <div className="relative lg:ml-2 flex w-6 flex-shrink-0 items-start lg:pt-1">
                  <div className="h-5 w-5 rounded-full bg-[#FD18EA]"></div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/80">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Timeline Layout */}
        <div className="relative hidden lg:block">
          {/* Center line + circles */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 transform"
            style={{ height: "100%" }}
          >
            {/* Gradient Line */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1"
              style={{
                height: "100%",
                background:
                  "linear-gradient(to bottom, #FF74FD, #FF13CB, #FF00C0, #E400AC, #B0007F, #450030)",
              }}
            ></div>

            {/* Timeline Circles */}
            <div className="relative">
              {benefits.slice(0, 6).map((benefit, index) => {
                const baseSpacing = 95;
                let yPosition = index * baseSpacing;

                if (index === 1) {
                  yPosition = baseSpacing * 1.05;
                } else if (index === 2) {
                  yPosition = baseSpacing * 2.1;
                } else if (index === 3) {
                  yPosition = baseSpacing * 3.15;
                } else if (index === 4) {
                  yPosition = baseSpacing * 4.2;
                } else if (index === 5) {
                  yPosition = baseSpacing * 5.25;
                }

                const circleColors = [
                  "#FF74FD",
                  "#FF13CB",
                  "#FF00C0",
                  "#E400AC",
                  "#B0007F",
                  "#450030",
                ];

                return (
                  <div
                    key={benefit.id}
                    className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full border-2"
                    style={{
                      top: `${yPosition}px`,
                      backgroundColor: circleColors[index] ?? "#FD18EA",
                      borderColor: circleColors[index] ?? "#FD18EA",
                    }}
                  ></div>
                );
              })}
            </div>
          </div>

          {/* Benefits - Desktop */}
          <div className="relative">
            {benefits.map((benefit) => (
              <div
                key={benefit.id}
                className="grid grid-cols-2 gap-8 items-start"
              >
                {benefit.side === "right" ? (
                  <>
                    {/* Left spacer */}
                    <div></div>
                    {/* Content */}
                    <div className="pr-4">
                      <h3 className="mb-3 text-2xl font-bold text-white">
                        {benefit.title}
                      </h3>
                      <p className="max-w-[528px] text-lg text-white/90">
                        {benefit.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Content */}
                    <div className="text-right pl-4">
                      <h3 className="mb-3 text-2xl font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="max-w-[528px] ml-auto text-lg text-white/90">
                        {benefit.description}
                      </p>
                    </div>
                    {/* Right spacer */}
                    <div></div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
