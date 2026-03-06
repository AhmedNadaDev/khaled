interface BenefitsSectionProps {
  dict?: any;
  locale?: string;
}

export default function ARHomeBenefitsSection({
  dict,
  locale,
}: BenefitsSectionProps) {
  const isRTL = locale === "ar";

  // Default benefits data
  const defaultBenefits = [
    {
      id: 1,
      side: "left",
      title: "Increase Conversion Rates and Boost Sales",
      description:
        "Turn virtual try-ons into real purchases by guiding users from inspiration to checkout in seconds.",
      color: "#D55F8B",
    },
    {
      id: 2,
      side: "right",
      title: "Reduce Return Rates and Increase Profits",
      description:
        "Let customers preview products on themselves, reducing guesswork and minimizing post-purchase dissatisfaction",
      color: "#C2406B",
    },
    {
      id: 3,
      side: "left",
      title: "Strengthen and Enhance Customer Confidence",
      description:
        "Build trust through accurate, realistic previews that help shoppers feel great about their choices before they buy.",
      color: "#8A2A46",
    },
    {
      id: 4,
      side: "right",
      title: "Offer Personalized Shopping Experiences",
      description:
        "Deliver a shopping experience based on user's features, preferences, and real-time interactions.",
      color: "#74273D",
    },
    {
      id: 5,
      side: "left",
      title: "Gain Consumer Data Insights on Preferences",
      description:
        "Track behavior and product interactions to refine strategies and optimize your offerings",
      color: "#5E172B",
    },
    {
      id: 6,
      side: "right",
      title: "Expand Reach with Engaging Digital Tools",
      description:
        "Reach global audiences through immersive, interactive solutions that captivate across platforms and cultures.",
      color: "#461120",
    },
  ];

  // Use dictionary data if available, otherwise use default
  const benefits =
    dict?.benefits?.items?.map((item, index) => ({
      ...defaultBenefits[index],
      title: item?.title ?? defaultBenefits[index]?.title,
      description: item?.description ?? defaultBenefits[index]?.description,
    })) ?? defaultBenefits;

  return (
    <section className="boxed-section bg-[#0d0306] py-16">
      {/* Header */}
      <div className="mb-12 text-center">
        <h2 className="font-oxanium text-vto-text-light mb-6 text-3xl font-semibold tracking-tight lg:text-4xl">
          <span className="text-[#C2406B]">Benefits</span>{" "}
          {dict?.benefits?.title?.replace("Benefits", "") ??
            "for Your Business"}
        </h2>
        <p className="font-montserrat text-vto-text-muted mx-auto max-w-5xl text-base lg:text-xl">
          {dict?.benefits?.subtitle ??
            "Deliver hyper-personalized journeys that reduce hesitation, inspire discovery, and keep customers coming back."}
        </p>
      </div>

      {/* Desktop Timeline Layout */}
      <div className="relative mx-auto hidden max-w-6xl lg:block">
        {/* Center Timeline SVG */}
        <div className="absolute top-0 bottom-0 left-1/2 w-5 -translate-x-1/2 transform">
          <svg
            className="h-full w-full"
            viewBox="0 0 20 800"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Gradient Line */}
            <defs>
              <linearGradient
                id="timelineGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#D55F8B" />
                <stop offset="20.26%" stopColor="#C2406B" />
                <stop offset="57.69%" stopColor="#8A2A46" />
                <stop offset="81.25%" stopColor="#461120" />
                <stop offset="95.19%" stopColor="#461120" />
              </linearGradient>
            </defs>

            <rect
              x="8"
              y="0"
              width="4"
              height="100%"
              fill="url(#timelineGradient)"
            />

            {/* Timeline Circles with individual colors */}
            {benefits.map((benefit, index) => {
              const padding = 1.5;
              const availableSpace = 100 - padding * 1.5;
              const yPercent =
                padding + (index / (benefits.length - 1)) * availableSpace;
              return (
                <circle
                  key={index}
                  cx="10"
                  cy={`${yPercent}%`}
                  r="10"
                  fill={benefit.color}
                />
              );
            })}
          </svg>
        </div>

        {/* Benefits - Desktop */}
        <div
          className="relative flex flex-col justify-between"
          style={{ minHeight: "780px" }}
        >
          {benefits.map((benefit, index) => (
            <div key={benefit.id} className="flex items-center">
              {benefit.side === "right" ? (
                <>
                  <div className="flex-1"></div>
                  <div className="w-25"></div>
                  {/* Content */}
                  <div className="flex-1 text-start">
                    <h3 className="font-oxanium mb-3 text-start text-2xl font-semibold text-white">
                      {benefit.title}
                    </h3>
                    <p className="font-montserrat text-start text-lg text-white/90">
                      {benefit.description}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* Content */}
                  <div className="flex-1 text-start">
                    <h3 className="font-oxanium mb-3 text-start text-2xl font-semibold text-white">
                      {benefit.title}
                    </h3>
                    <p className="font-montserrat text-start text-lg text-white/90">
                      {benefit.description}
                    </p>
                  </div>
                  <div className="w-25"></div>
                  <div className="flex-1"></div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Timeline Layout */}
      <div className="relative lg:hidden">
        {/* Left Timeline */}
        <div className="absolute top-0 bottom-0 start-2 w-1 bg-[#441525]"></div>

        {/* Benefits - Mobile */}
        <div className="space-y-8">
          {benefits.map((benefit, index) => (
            <div key={benefit.id} className="flex gap-4">
              {/* Timeline Circle */}

              <div className="relative flex w-6 flex-shrink-0 items-start">

                <div
                  className="h-5 w-5 rounded-full"
                  style={{ backgroundColor: benefit.color }}
                ></div>
              </div>

              {/* Content */}
              <div className="flex-1 pb-2">
                <h3 className="font-oxanium mb-2 text-lg font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="font-montserrat text-sm leading-relaxed text-white/80">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
