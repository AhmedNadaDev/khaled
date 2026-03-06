interface HubStatisticProps {
  dict?: {
    hubStatistic?: {
      title: string;
      statistics: Array<{
        percentage: string;
        title: string;
        description: string;
      }>;
    };
  };
  locale?: string;
}

export default function PurpleStatistic({ dict, locale }: HubStatisticProps) {
  const isRTL = locale === "ar";

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Key Statistics",
    statistics: [
      {
        percentage: "40%",
        title: "Purchase Conversions",
        description: "When VTO features are used.",
      },
      {
        percentage: "65%",
        title: "Customers Prefer",
        description: "Trying virtually before buying",
      },
      {
        percentage: "49%",
        title: "Buyer Confidence",
        description: "about their purchase decisions",
      },
    ],
  };

  const data = dict?.hubStatistic || fallbackData;

  const gradientColors = [
    "from-cyan-400 to-blue-400",
    "from-purple-400 to-pink-400",
    "from-green-400 to-cyan-400",
  ];

  return (
    <section className={`relative px-4 py-12 sm:px-6 lg:px-24 lg:py-20`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-12 lg:mb-16">
          <h2 className="font-oxanium mb-3 text-2xl font-bold sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            {data.title}
          </h2>
        </div>

        <div className="relative">
          {/* Background aurora image */}
          <div
            className="h-full w-full rounded-2xl bg-cover bg-center sm:rounded-3xl"
            style={{
              backgroundImage: "url('/images/bg-ai.png')",
            }}
          >
            <div className="rounded-2xl bg-black/40 p-6 sm:rounded-3xl sm:p-8 lg:p-16">
              <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
                {data.statistics.map((stat, index) => (
                  <div
                    key={index}
                    className="space-y-4 rounded-2xl border border-[#cccccc26] p-4 text-center backdrop-blur-sm transition-all duration-300 hover:scale-105 sm:space-y-6 sm:p-6 lg:p-8"
                  >
                    <div className="bg-nova-glass mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[#cccccc26] sm:h-12 sm:w-12">
                      <svg
                        className="text-nova-text-light h-5 w-5 sm:h-6 sm:w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    </div>
                    <div
                      className={`font-oxanium bg-white bg-clip-text text-2xl font-bold text-transparent sm:text-4xl lg:text-6xl`}
                    >
                      {stat.percentage}
                    </div>
                    <div>
                      <h3 className="font-montserrat mb-1 text-base font-semibold sm:font-bold sm:mb-2 sm:text-xl">
                        {stat.title}
                      </h3>
                      <p className="text-nova-text-light font-montserrat text-xs sm:text-base">
                        {stat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
