import React from "react";

export interface StatisticItem {
  percentage: string;
  title: string;
  description: string;
}

export interface HubStatisticData {
  title: string;
  statistics: StatisticItem[];
}

interface HubStatisticProps {
  dict?: {
    hubStatistic?: HubStatisticData;
  };
  locale?: string;
  data?: HubStatisticData;
  bgColor?: string;
}

export default function HubStatistic({
  dict,
  locale,
  data: directData,
  bgColor,
}: HubStatisticProps) {
  const fallbackData: HubStatisticData = {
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

  const content = directData || dict?.hubStatistic || fallbackData;

  return (
    <section
      className={`boxed-section relative py-5 sm:py-12 lg:py-20 ${bgColor ? `bg-${bgColor}` : null}`}
    >
      <div>
        <div className="mb-8 text-center sm:mb-12 lg:mb-16">
          <h2 className="font-oxanium mb-3 text-[30px] font-bold sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            {content.title}
          </h2>
        </div>

        <div className="relative">
          {bgColor && (
            <div
              className="absolute inset-0 -z-10 rounded-xl"
              style={{
                backgroundColor: bgColor,
                opacity: 0.3,
              }}
            />
          )}
          <div
            className="h-full w-full rounded-lg bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/gate/vto/aurora.jpg')",
            }}
          >
            <div className="rounded-2xl p-8 sm:rounded-3xl sm:p-8 lg:p-16">
              <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
                {content.statistics.map((stat, index) => (
                  <div
                    key={index}
                    className="md:py0 space-y-4 rounded-2xl border border-[#304579] bg-[#0f172a]/10 p-3 text-center backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-[#030712]/80 sm:space-y-6 sm:p-6 md:px-0"
                  >
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 sm:h-12 sm:w-12">
                      <svg
                        className="h-5 w-5 text-white sm:h-6 sm:w-6"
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

                    <div className="font-oxanium text-2xl font-semibold text-white sm:text-4xl lg:text-5xl">
                      {stat.percentage}
                    </div>

                    <div>
                      <h3 className="font-montserrat sm:mb-2p mb-1 text-base font-semibold text-white sm:text-lg">
                        {stat.title}
                      </h3>
                      <p className="font-montserrat text-xs sm:text-base">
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
