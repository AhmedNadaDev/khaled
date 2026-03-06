interface BenefitsSectionProps {
  dict?: any;
  locale: string;
}

export default function BenefitsSection({
  dict,
  locale,
}: BenefitsSectionProps) {
  // Default benefits data - tetap sama persis
  const defaultBenefits = [
    {
      id: 1,
      side: "left",
      title: "Increase Conversion Rates and Boost Sales",
      description:
        "Turn virtual try-ons into real purchases by guiding users from inspiration to checkout in seconds.",
      color: "#A44C58", // reddish-brown
    },
    {
      id: 2,
      side: "right",
      title: "Reduce Return Rates and Increase Profits",
      description:
        "Let customers preview products on themselves, reducing guesswork and minimizing post-purchase dissatisfaction.",
      color: "#F19648", // orange
    },
    {
      id: 3,
      side: "left",
      title: "Strengthen and Enhance Customer Confidence",
      description:
        "Build trust through accurate, realistic previews that help shoppers feel great about their choices before they buy.",
      color: "#F7EC6F", // yellow
    },
    {
      id: 4,
      side: "right",
      title: "Offer Personalized Shopping Experiences",
      description:
        "Deliver a shopping experience based on user's features, preferences, and real-time interactions.",
      color: "#7CF79D", // green
    },
    {
      id: 5,
      side: "left",
      title: "Gain Consumer Data Insights on Preferences",
      description:
        "Track behavior and product interactions to refine strategies and optimize your offerings.",
      color: "#62B5D1", // light blue
    },
    {
      id: 6,
      side: "right",
      title: "Expand Reach with Engaging Digital Tools",
      description:
        "Reach global audiences through immersive, interactive solutions that captivate across platforms and cultures.",
      color: "#62B5D1", // light blue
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
    <section className="boxed-section py-5 sm:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="font-oxanium text-vto-text-light mb-4 text-3xl font-semibold tracking-tight sm:mb-6 sm:text-3xl md:text-4xl">
            {locale === "en" ? (
              <>
                <span style={{ color: "#4AA0F7" }}>Benefits</span> for Your
                Business
              </>
            ) : (
              "فوائد لأعمالك"
            )}
          </h2>
          <p className="font-montserrat text-vto-text-muted mx-auto max-w-5xl text-base md:text-lg lg:text-xl">
            {dict?.benefits?.subtitle ??
              "Deliver hyper-personalized journeys that reduce hesitation, inspire discovery, and keep customers coming back."}
          </p>
        </div>

        {/* Mobile Timeline Layout */}
        <div className="relative block md:hidden">
          {/* Left Timeline */}
          <div className="absolute top-0 bottom-0 start-2 w-1 bg-blue-500"></div>

          {/* Benefits - Mobile */}
          <div className="space-y-6 sm:space-y-8">
            {benefits.map((benefit, index) => (
              <div key={benefit.id} className="flex sm:gap-4">
                {/* Timeline Circle */}
                <div className="relative flex w-6 flex-shrink-0 items-start">
                  <div className="h-5 w-5 rounded-full bg-blue-500"></div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <h3 className="font-oxanium mb-2 text-base font-bold text-white sm:text-xl">
                    {benefit.title}
                  </h3>
                  <p className="font-montserrat text-xs leading-relaxed text-white/90 sm:text-base">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Layout - Timeline */}
        <div className="relative hidden md:block">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 transform" style={{ height: '100%' }}>
            {/* Blue Line */}
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700"
              style={{ height: '100%' }}
            ></div>
            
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
                
                return (
                  <div
                    key={benefit.id}
                    className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-blue-500 border-2 border-blue-400"
                    style={{ top: `${yPosition}px` }}
                  ></div>
                );
              })}
            </div>
          </div>

          {/* Benefits */}
          <div className="relative">
            {benefits.map((benefit, index) => (
              <div key={benefit.id} className="grid grid-cols-2 gap-8 items-start">
                {benefit.side === "right" ? (
                  <>
                    {/* Left spacer for right-aligned content */}
                    <div className=""></div>
                    {/* Content */}
                    <div className="pr-4">
                      <h3 className="font-oxanium mb-3 text-xl lg:text-2xl font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="font-montserrat text-base lg:text-lg text-white/90">
                        {benefit.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Content */}
                    <div className="text-right pl-4">
                      <h3 className="font-oxanium mb-3 text-xl lg:text-2xl font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="font-montserrat text-base lg:text-lg text-white/90">
                        {benefit.description}
                      </p>
                    </div>
                    {/* Right spacer for left-aligned content */}
                    <div className=""></div>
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