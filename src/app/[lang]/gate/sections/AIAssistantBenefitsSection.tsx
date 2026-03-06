export default function AIAssistantBenefitsSection({
  dict,
  locale,
}: {
  dict?: any;
  locale?: string;
}) {
  const isRTL = locale === "ar";

  // Use translations or fallback to original text
  const translatedBenefits = dict?.aiAssistant?.benefits?.items || [];
  const fallbackBenefits = [
    {
      side: "left",
      title: "Enhanced Customer Guidance",
      description:
        "Provide clear, reliable support that helps users make informed decisions",
      color: "#10B981",
    },
    {
      side: "right",
      title: "Stronger Loyalty",
      description:
        "Deliver consistent, personalized experiences that build trust and long-term relationships",
      color: "#059669",
    },
    {
      side: "left",
      title: "Increased Engagement",
      description:
        "Keep customers interacting longer with seamless, intuitive assistance",
      color: "#047857",
    },
    {
      side: "right",
      title: "Cross-Selling Opportunities",
      description:
        "Offer relevant recommendations to increase basket size and value",
      color: "#065F46",
    },
    {
      side: "left",
      title: "Boosted Conversions",
      description:
        "Guide users toward the right solutions, reducing hesitation and abandoned journeys",
      color: "#064E3B",
    },
    {
      side: "right",
      title: "Actionable Insights",
      description:
        "Gain data on customer interactions, preferences, and trends to refine offerings",
      color: "#022C22",
    },
  ];

  // Merge translations with fallback, ensuring we have all required properties
  const benefits =
    translatedBenefits.length > 0
      ? translatedBenefits.map((benefit: any, index: number) => ({
          ...benefit,
          side: benefit.side || (index % 2 === 0 ? "left" : "right"),
          color: benefit.color || fallbackBenefits[index]?.color || "#10B981",
        }))
      : fallbackBenefits;

  return (
    <section className="boxed-section relative overflow-hidden bg-black py-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/bg.png"
          alt="AI Assistant Background"
          className="h-full w-full object-cover opacity-20"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
            WebkitMaskComposite: "intersect",
            maskImage:
              "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
        {/* Overlay untuk membuat background lebih gelap */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2
            className="font-oxanium mb-6 text-center text-3xl font-semibold tracking-tight text-white lg:text-4xl"
            dangerouslySetInnerHTML={{
              __html:
                dict?.aiAssistant?.benefits?.title ??
                '<span class="text-[#19c974]">Benefits</span> for Your Business',
            }}
          />
          <p className="font-montserrat mx-auto max-w-5xl text-center text-xl text-white/80">
            {dict?.aiAssistant?.benefits?.subtitle ||
              "Provide your customers with intelligent guidance, clear information, and seamless support that reduces hesitation, inspires discovery, and builds lasting loyalty."}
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
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="16.67%" stopColor="#059669" />
                  <stop offset="33.33%" stopColor="#047857" />
                  <stop offset="50%" stopColor="#065F46" />
                  <stop offset="66.67%" stopColor="#064E3B" />
                  <stop offset="83.33%" stopColor="#022C22" />
                  <stop offset="100%" stopColor="#022C22" />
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
              {benefits.map((benefit, index) => {
                let yPosition = 50 + index * 150;
                // Naikkan titik ke-2, ke-4, dan 2 titik paling bawah
                if (index === 1) {
                  yPosition -= 10;
                } else if (index === 3) {
                  yPosition -= 15;
                } else if (index >= 4) {
                  yPosition -= 40;
                }
                return (
                  <circle
                    key={`circle-${index}`}
                    cx="10"
                    cy={yPosition}
                    r="10"
                    fill={benefit.color}
                  />
                );
              })}
            </svg>
          </div>

          {/* Benefits - Desktop */}
          <div className="relative">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center last:mb-0">
                {benefit.side === "right" ? (
                  <>
                    {/* Left spacer for right-aligned content */}
                    <div className="flex-1"></div>
                    {/* Center spacer */}
                    <div className="w-10"></div>
                    {/* Content */}
                    <div className="flex-1">
                      <h3
                        className={`font-oxanium mb-3 text-start text-2xl font-semibold text-white`}
                      >
                        {benefit.title}
                      </h3>
                      <p
                        className={`font-montserrat text-start text-lg text-white/90`}
                      >
                        {benefit.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Content */}
                    <div className={`flex-1 text-end`}>
                      <h3
                        className={`font-oxanium mb-3 text-end text-2xl font-semibold text-white`}
                      >
                        {benefit.title}
                      </h3>
                      <p
                        className={`font-montserrat text-end text-lg text-white/90`}
                      >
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
          {/* Left Timeline with Gradient */}
          <div className="absolute top-0 bottom-0 start-2 w-1">
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(to bottom, #10B981 0%, #059669 16.67%, #047857 33.33%, #065F46 50%, #064E3B 66.67%, #022C22 83.33%, #022C22 100%)",
              }}
            ></div>
          </div>

          {/* Benefits - Mobile */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex sm:gap-4">
                {/* Timeline Circle */}
                <div className="relative lg:ml-2 flex w-6 flex-shrink-0 items-start lg:pt-1">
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
      </div>
    </section>
  );
}
