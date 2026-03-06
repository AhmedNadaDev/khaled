interface AITechBenefitsSectionProps {
  dict?: {
    aiTech?: {
      benefits?: {
        title?: string;
        subtitle?: string;
        items?: Array<{
          title: string;
          description: string;
        }>;
      };
    };
  };
  locale?: string;
}

export default function AITechBenefitsSection({
  dict,
  locale,
}: AITechBenefitsSectionProps) {
  const isRTL = locale === "ar";
  // const benefitsData = dict?.aiTech?.benefits?.items ?? [
  const benefitsData = [
    {
      title: "Increase Conversion Rates and Boost Sales",
      description:
        "Use AI-driven insights and recommendations to guide customers from inspiration to purchase.",
      color: "#51F7E1",
    },
    {
      title: "Reduce Return Rates and Increase Profits",
      description:
        "Deliver precise, data-backed product matches that minimize mismatches and post-purchase dissatisfaction.",
      color: "#1DE4D0",
    },
    {
      title: "Strength and Enhance Customer Confidence",
      description:
        "Build trust with personalized AI analyses and tailored guidance that empower shoppers to buy with certainty.",
      color: "#05C7B7",
    },
    {
      title: "Offer Personalized Shopping Experiences",
      description:
        "Deliver a shopping experience based on user’s features, preferences, and real-time interactions.",
      color: "#00A196",
    },
    {
      title: "Gain Consumer Data Insights on Preferences",
      description:
        "Track behavior and product interactions to refine strategies and optimize your offerings",
      color: "#058079",
    },
    {
      title: "Expand Reach with Engaging Digital Tools",
      description:
        "Reach global audiences through immersive, interactive solutions that captivate across platforms and cultures.",
      color: "#0A6561",
    },
  ];

  const benefits = benefitsData.map((item, index) => ({
    id: index + 1,
    side: index % 2 === 0 ? "left" : "right",
    title: item.title,
    description: item.description,
    color: item.color,
  }));

  return (
    <section className="bg-[#000f0f] px-4 py-16 lg:px-36">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-6 text-center text-3xl font-bold tracking-tight text-white lg:text-4xl">
            <span className="text-[#1DE4D0]">Benefits</span> For Your Business
          </h2>
          <p className="mx-auto text-center text-base text-white/80 lg:text-xl">
            {dict?.aiTech?.benefits?.subtitle ??
              "Deliver hyper-personalized journeys that reduce hesitation, inspire discovery, and keep customers coming back."}
          </p>
        </div>

        {/* Desktop Timeline Layout */}
        <div className="relative mx-auto hidden max-w-5xl lg:block">
          {/* Center Timeline SVG */}
          <div className="absolute top-0 bottom-0 left-1/2 w-5 -translate-x-1/2 transform">
            <svg className="h-full w-full" viewBox="0 0 20 800" fill="none">
              {/* Gradient Line */}
              <defs>
                <linearGradient
                  id="timelineGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#51F7E1" />
                  <stop offset="16.67%" stopColor="#1DE4D0" />
                  <stop offset="33.33%" stopColor="#05C7B7" />
                  <stop offset="50%" stopColor="#00A196" />
                  <stop offset="66.67%" stopColor="#058079" />
                  <stop offset="83.33%" stopColor="#0A6561" />
                  <stop offset="100%" stopColor="#0A6561" />
                </linearGradient>
              </defs>

              <rect
                x="8"
                y="0"
                width="4"
                height="800"
                fill="url(#timelineGradient)"
              />

              {/* Timeline Circles with individual colors */}
              <circle cx="10" cy="25" r="10" fill="#51F7E1" />
              <circle cx="10" cy="155" r="10" fill="#1DE4D0" />
              <circle cx="10" cy="290" r="10" fill="#05C7B7" />
              <circle cx="10" cy="420" r="10" fill="#00A196" />
              <circle cx="10" cy="555" r="10" fill="#058079" />
              <circle cx="10" cy="690" r="10" fill="#0A6561" />
            </svg>
          </div>

          {/* Benefits - Desktop */}
          <div className="relative min-w-[1056px] justify-self-center">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="flex items-center last:mb-0">
                {benefit.side === "right" ? (
                  <>
                    {/* Left spacer for right-aligned content */}
                    <div className="flex-1"></div>
                    {/* Center spacer */}
                    <div className="w-10"></div>
                    {/* Content */}
                    <div className="flex-1 text-start">
                      <h3 className="font-oxanium mb-3 text-start text-2xl font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="text-start text-lg text-white/90">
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
                      <p className="text-start text-lg text-white/90">
                        {benefit.description}
                      </p>
                    </div>
                    {/* Center spacer */}
                    <div className="w-10"></div>
                    {/* Right spacer for left-aligned content */}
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
          <div className="absolute start-2 top-0 bottom-0 w-1 bg-[#14B8A6] sm:start-3"></div>

          {/* Benefits - Mobile */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div key={benefit.id} className="flex sm:gap-4">
                {/* Timeline Circle */}
                <div className="relative flex w-6 flex-shrink-0 items-start sm:ms-1">
                  <div className="h-5 w-5 rounded-full bg-[#14B8A6] sm:h-5 sm:w-5"></div>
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
      </div>
    </section>
  );
}
