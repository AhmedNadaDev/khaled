"use client";

import GradientButton from "@/components/button/gradient-button";
import Link from "next/link";

interface ARSpaceSolutionsSectionProps {
  dict?: any;
  locale?: string;
}

export default function ARSpaceSolutionsSection({
  dict,
  locale,
}: ARSpaceSolutionsSectionProps) {
  const isRTL = locale === "ar";

  // Default solutions data with links
  const defaultSolutions = [
    {
      id: 1,
      title: "AR Interior Suite",
      description:
        "Virtually place décor, furniture, and wall accents like lamps, mirrors, clocks, panels, vases, beds, tables, and chairs into any room. Customers can visualize how each item fits and complements their environment before making a purchase.",
      image: "/images/Frame-ar-home-1.png",
      buttonText: "Explore",
      link: "/gate/ar-home/ar-interior-suite",
    },
    {
      id: 2,
      title: "AR Space Visualization Suite",
      description:
        "Go beyond single products with full-room visualizations. From flooring and wall finishes to complete interior layouts, customers can explore and design entire spaces with immersive accuracy, helping them see the bigger picture and make confident decisions.",
      image: "/images/Frame-ar-home-2.png",
      buttonText: "Explore",
      link: "/gate/space-visualization",
    },
  ];

  // Use dictionary data if available, otherwise use default
  const solutions =
    dict?.arHome?.arSpaceSolutions?.items?.map((item: any, index: number) => ({
      ...defaultSolutions[index],
      title: item?.title ?? defaultSolutions[index]?.title,
      description: item?.description ?? defaultSolutions[index]?.description,
      buttonText: item?.buttonText ?? defaultSolutions[index]?.buttonText,
      link: item?.link ?? defaultSolutions[index]?.link,
    })) ?? defaultSolutions;

  return (
    <section className="boxed-section relative overflow-hidden bg-[#0d0306] py-12 sm:py-16 md:py-20">
      <div
        className={`pointer-events-none absolute top-[700px] h-[705px] w-[360px] -translate-y-1/2 bg-[#74273D] opacity-75 blur-[230px] ${isRTL ? "left-0" : "right-0"} `}
      />

      <div className="relative z-10 mx-auto">
        {/* Header */}
        <div className={`mb-8 text-center sm:mb-12 md:mb-8`}>
          <h2
            className={`font-oxanium mb-4 text-center text-2xl font-semibold tracking-tight text-white sm:mb-6 sm:text-3xl md:text-4xl`}
          >
            {isRTL ? (
              <>
                نقدم <span className="text-[#9E2D4F]">حلول</span> بوابة الفضاء
                AR
              </>
            ) : (
              <>
                AR Space Gate <span className="text-[#9E2D4F]">Solutions</span>{" "}
                We Provide
              </>
            )}
          </h2>
          <p
            className={`font-montserrat mx-auto max-w-4xl text-center text-sm font-medium text-[#FAFAFA] sm:text-base md:text-lg`}
          >
            {dict?.arHome?.arSpaceSolutions?.subtitle ??
              "AR tools that help customers visualize, explore, and design spaces."}
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {solutions.map((solution) => (
            <Link
              key={solution.id}
              href={solution.link}
              className="block h-full"
            >
              <div
                className="relative h-full cursor-pointer overflow-hidden rounded-2xl border-2 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                style={{ backgroundColor: "#C2406B4D", borderColor: "#450030" }}
              >
                <div className="flex h-full flex-col p-3.5 sm:p-8">
                  {/* Image */}
                  <div className="relative mb-6 overflow-hidden rounded-xl">
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="h-auto w-full rounded-xl object-cover"
                    />
                  </div>

                  <div className="mb-2 sm:mb-4 flex items-center justify-center gap-4">
                    <h3 className="font-oxanium text-center text-xl font-semibold text-white sm:text-3xl">
                      {solution.title}
                    </h3>

                    <GradientButton
                      variant="explore"
                      icon={
                        <svg
                          className="mb-1"
                          width="16"
                          height="20"
                          viewBox="0 0 16 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <defs>
                            <linearGradient
                              id="paint0_linear_13517_10075"
                              x1="4.66666"
                              y1="12"
                              x2="11.3364"
                              y2="12"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#4AFF35" />
                              <stop offset="0.23" stopColor="#32FE6F" />
                              <stop offset="0.5" stopColor="#18FEAD" />
                              <stop offset="0.7" stopColor="#08FED5" />
                              <stop offset="0.8" stopColor="#02FEE4" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M4.66666 15.3333L11.3333 8.66663M11.3333 8.66663H4.66666M11.3333 8.66663V15.3333"
                            stroke="url(#paint0_linear_13517_10075)"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      }
                      className="absolute top-5 end-5 sm:top-10 sm:end-10 md:top-auto md:end-auto md:relative"
                    >
                      {solution.buttonText}
                    </GradientButton>
                  </div>

                  {/* Description */}
                  <p className="font-montserrat text-center text-sm leading-relaxed text-[#FAFAFA] sm:text-lg">
                    {solution.description}
                  </p>
                </div>

                {/* Bottom accent glow with red tone */}
                <div className="absolute right-0 bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-[#441525]/50 to-transparent"></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div
        className="absolute right-0 bottom-0 left-0 z-0 h-40 bg-gradient-to-t to-transparent"
        style={{
          background: "linear-gradient(to top, #0d0306 0%, transparent 100%)",
        }}
      ></div>
    </section>
  );
}
