interface AiPoweredAssistantBenefitsSectionProps {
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

export default function AiPoweredAssistantBenefitsSection({
  dict,
  locale,
}: AiPoweredAssistantBenefitsSectionProps) {
  const isRTL = locale === "ar";
  const benefitsData = dict?.gates?.visualization?.benefits?.items ?? [
    {
      id: 1,
      side: "left",
      title: "Enhanced Customer Guidance",
      description:
        " Provide clear, reliable support that helps users make informed decisions.",
      color: "#1DE483",
    },
    {
      id: 2,
      side: "right",
      title: "Stronger Loyalty",
      description:
        "Deliver consistent, personalized experiences that build trust and long-term relationships.",
      color: "#1DE483",
    },
    {
      id: 3,
      side: "left",
      title: "Increased Engagement",
      description:
        "Keep customers interacting longer with seamless, intuitive assistance.",
      color: "#1DE483",
    },
    {
      id: 4,
      side: "right",
      title: "Cross-Selling Opportunities",
      description:
        "Offer relevant recommendations to increase basket size and value.",
      color: "#1DE483",
    },
    {
      id: 5,
      side: "left",
      title: "Boosted Conversions",
      description:
        "Guide users toward the right solutions, reducing hesitation and abandoned journeys.",
      color: "#1DE483",
    },
    {
      id: 6,
      side: "right",
      title: "Actionable Insights",
      description:
        "Gain data on customer interactions, preferences, and trends to refine offerings.",
      color: "#1DE483",
    },
  ];

  const benefits = benefitsData.map((item, index) => ({
    id: item.id ?? index + 1,
    side: item.side ?? (index % 2 === 0 ? "left" : "right"),
    title: item.title,
    description: item.description,
    color: item.color ?? "#1DE483",
  }));

  return (
    <section className="bg-black px-4 py-16">
      <div className="mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-center text-3xl font-[600] tracking-tight text-white lg:text-4xl">
            <span className="text-[#1DE483]">
              {dict?.gates?.visualization?.benefits?.title?.split(" ")[0] ??
                "Benefits"}
            </span>{" "}
            {dict?.gates?.visualization?.benefits?.title
              ?.split(" ")
              .slice(1)
              .join(" ") ?? "For Your Business"}
          </h2>
          <p className="mx-auto max-w-6xl text-center text-base font-[400] text-white/80 lg:text-xl">
            {dict?.gates?.visualization?.benefits?.subtitle ??
              "Provide your customers with intelligent guidance, clear information, and seamless support that reduces hesitation, inspires discovery, and builds lasting loyalty."}
          </p>
        </div>

        {/* Desktop Timeline Layout */}
        <div className="relative mx-auto hidden lg:block">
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
                  <stop offset="0%" stopColor="#51F7A1" />
                  <stop offset="16.67%" stopColor="#05C76C" />
                  <stop offset="33.33%" stopColor="#00A158" />
                  <stop offset="50%" stopColor="#05804A" />
                  <stop offset="66.67%" stopColor="#0A653E" />
                  <stop offset="83.33%" stopColor="#0E5336" />
                  <stop offset="100%" stopColor="#0E5336" />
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
              <circle cx="10" cy="13" r="13" fill="#51F7A1" />
              <circle cx="10" cy="155" r="13" fill="#05C76C" />
              <circle cx="10" cy="290" r="13" fill="#00A158" />
              <circle cx="10" cy="420" r="13" fill="#05804A" />
              <circle cx="10" cy="555" r="13" fill="#0A653E" />
              <circle cx="10" cy="690" r="13" fill="#0E5336" />
            </svg>
          </div>

          {/* Benefits - Desktop */}
          <div className="relative">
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
                      <h3 className="mb-3 text-start text-2xl font-bold text-white">
                        {benefit.title}
                      </h3>
                      <p className="max-w-[528px] text-start text-lg text-white/90">
                        {benefit.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Content */}
                    <div className="flex-1 place-items-end text-end">
                      <h3 className="mb-3 text-end text-2xl font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="max-w-[528px] text-end text-lg text-white/90">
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
          <div className="absolute top-0 bottom-0 left-3 w-1 bg-[#1DE483]"></div>

          {/* Benefits - Mobile */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div key={benefit.id} className="flex gap-4">
                {/* Timeline Circle */}
                <div className="relative ml-2 flex w-6 flex-shrink-0 items-start pt-1">
                  <div className="h-3 w-3 rounded-full bg-[#1DE483]"></div>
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
