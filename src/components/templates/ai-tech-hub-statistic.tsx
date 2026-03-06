import Image from "next/image";
import React from "react";

export interface StatisticItem {
  percentage: string;
  title: string;
  description: string;
}

export interface AiTechHubStatisticData {
  title: string;
  statistics: StatisticItem[];
}

interface AiTechHubStatisticProps {
  dict?: {
    hubStatistic?: AiTechHubStatisticData;
  };
  locale?: string;
  data?: AiTechHubStatisticData;
  bgColor?: string;
  bgImgUrl?: string;
}

export default function AiTechHubStatistic({
  dict,
  locale,
  data: directData,
  bgColor,
  bgImgUrl = "/images/gate/vto/aurora.jpg",
}: AiTechHubStatisticProps) {
  const fallbackData: AiTechHubStatisticData = {
    title: "Key Statistics",
    statistics: [
      {
        percentage: "78%",
        title: "Increase In Purchasing",
        description: "When shoppers get personalized beauty recommendations",
      },
      {
        percentage: "65%",
        title: "Longer Time on Platforms",
        description: "Offering interactive, face-based beauty experiences.",
      },
      {
        percentage: "2.5%",
        title: "Higher Conversion Rates",
        description: "when AI-driven face analysis guides product selection.",
      },
    ],
  };

  const content = directData || dict?.hubStatistic || fallbackData;

  return (
    <section
      className={`relative px-4 py-12 sm:px-6 lg:px-24 lg:py-20 ${bgColor ? `bg-${bgColor}` : null}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-12 lg:mb-16">
          <h2 className="font-oxanium mb-3 text-2xl font-bold sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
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
            className="h-full w-full rounded-2xl bg-cover bg-center sm:rounded-3xl"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${bgImgUrl}')`,
            }}
          >
            <div className="rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:p-16">
              <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
                {content.statistics.map((stat, index) => (
                  <div
                    key={index}
                    className="space-y-4 rounded-2xl border p-4 text-center backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-[#030712]/80 sm:space-y-6 sm:p-6 lg:p-8"
                  >
                    <Image
                      width={51}
                      height={49}
                      src="/svgs/statistic-arrow.svg"
                      alt="Statistic Icon"
                      className="mx-auto"
                    />

                    <div className="font-oxanium text-2xl font-semibold text-white sm:text-4xl lg:text-5xl">
                      {stat.percentage}
                    </div>

                    <div>
                      <h3 className="font-montserrat mb-1 text-base sm:text-lg font-semibold text-white sm:mb-2">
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
