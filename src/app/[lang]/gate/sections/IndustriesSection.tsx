"use client";

import Image from "next/image";
import { useState } from "react";

interface Industry {
  id: number;
  title: string;
  icon: string;
  description: string;
  image: string;
  glowColor?: string;
}

const defaultIndustries: Industry[] = [
  {
    id: 0,
    title: "Beauty & Cosmetics",
    icon: "/svgs/couch.svg",
    description:
      "Allow your customers to virtually test an extensive range of makeup products - lipsticks, foundations, eyeshadows, blushes, and more - in real time. This immersive and interactive experience helps them visualize their complete look with accuracy and confidence before making a purchase, resulting in happier customers, stronger brand loyalty, and higher conversion rates for your business.",
    image: "/images/gate/vto/1.png",
    glowColor: "#4AA0F7",
  },
  {
    id: 1,
    title: "Jewelry & Accessories",
    icon: "/svgs/jewelery.svg",
    description:
      "Allow your customers to virtually try on rings, necklaces, earrings, bracelets, and watches in real time with stunning accuracy. This immersive experience helps them see how each piece complements their personal style, mix and match items with ease, and discover their perfect look before purchase. By recreating the excitement of in-store shopping, your brand delivers confidence and satisfaction.",
    image: "/images/gate/vto/2.png",
    glowColor: "#05C76C",
  },
  {
    id: 2,
    title: "E-Commerce Platforms",
    icon: "/svgs/shopping-cart.svg",
    description:
      "Integrate virtual try-on across a wide range of product categories, letting shoppers see exactly how makeup products, jewelry and accessories will look or fit before adding them to their cart. Enhance online shopping with an interactive, realistic experience. This creates a more interactive, confidence-driven shopping journey, increasing time spent on site, reducing cart abandonment, and driving higher sales.",
    image: "/images/gate/vto/3.png",
    glowColor: "#F2FF00",
  },
  {
    id: 3,
    title: "Retail & Department Stores",
    icon: "/svgs/retail.svg",
    description:
      "Bring virtual try-on experiences to in-store screens, interactive kiosks, or mobile apps. Create a seamless bridge between physical and digital shopping, allowing customers to explore, mix, and match items in real time for a fully engaging retail experience. This encourages customers to spend more time exploring collections, mixing and matching products, and engaging deeply with the brand.",
    image: "/images/gate/vto/4.png",
    glowColor: "#A44C58",
  },
];

interface IndustriesSectionProps {
  dict?: {
    industries?: {
      title?: string;
      subtitle: string;
      titleHighlight?: string;
      ctaButton?: string;
      items?: Array<{
        title?: string;
        description?: string;
      }>;
    };
    [key: string]: unknown;
  };
  locale?: string;
  industries?: Industry[];
  highlightColor?: string;
  showCTAButton?: boolean;
  bgColor?: string;
  desktopCardBgColor?: string;
  subtitle?: string;
  titlePosition?: "center" | "top";
}

export default function IndustriesSection({
  dict,
  industries: propIndustries,
  highlightColor,
  showCTAButton = false,
  bgColor,
  desktopCardBgColor,
  subtitle,
  titlePosition = "center",
}: IndustriesSectionProps) {
  const highlightColorC = highlightColor ? highlightColor : "#4AA0F7";
  const [activeCard, setActiveCard] = useState(0);

  const staticGlowColors = [
    "#62B5D1",
    "#F7EC6F",
    "#7CF79D",
    "#EC9F06",
    "#A44C58",
  ];

  const baseData = propIndustries || defaultIndustries;

  const industries = baseData.map((item, index) => {
    const dictItem = dict?.industries?.items?.[index];
    return {
      ...item,
      title: dictItem?.title ?? item.title,
      description: dictItem?.description ?? item.description,
    };
  });

  const industriesTitle = dict?.industries?.title || "";
  const industriesTitleHighlight = dict?.industries?.titleHighlight;

  return (
    <section
      className={`px-4 py-5 sm:px-6 lg:px-20 lg:py-16 ${
        bgColor ? "bg-[" + bgColor + "]" : "bg-[#020617]"
      }`}
    >
      <div>
        <div className="mx-auto mb-5 max-w-[1176px] text-center sm:mb-12 md:mb-16">
          <h2 className="font-oxanium mb-4 text-2xl font-bold tracking-tight text-white sm:mb-6 sm:text-3xl md:text-4xl">
            {industriesTitleHighlight ? (
              industriesTitle.includes(industriesTitleHighlight) ? (
                industriesTitle
                  .split(industriesTitleHighlight)
                  .map((part, index, arr) => (
                    <span key={index}>
                      {part}
                      {index < arr.length - 1 && (
                        <span style={{ color: highlightColorC }}>
                          {industriesTitleHighlight}
                        </span>
                      )}
                    </span>
                  ))
              ) : (
                <>
                  {industriesTitle}
                  <span style={{ color: highlightColorC }}>
                    {industriesTitleHighlight}
                  </span>
                </>
              )
            ) : (
              industriesTitle
            )}
          </h2>
          <p className="text-base text-[#ECECED] sm:text-xl">
            {dict?.industries?.subtitle}
          </p>
        </div>

        {/* Mobile View */}
        <div className="block lg:hidden">
          <div className="space-y-4 sm:space-y-6">
            {industries?.map((industry, index) => {
              const isActive = activeCard === index;
              const glowColor =
                industry.glowColor ||
                staticGlowColors[index % staticGlowColors.length];

              return (
                <div
                  key={industry.id}
                  onClick={() => setActiveCard(index)}
                  style={{
                    backgroundColor: desktopCardBgColor,
                    flexGrow: isActive ? 5 : 0.7,
                    flexShrink: 1,
                    flexBasis: 0,
                  }}
                  className="relative cursor-pointer overflow-hidden rounded-[12px] border border-white/20 p-4 backdrop-blur-2xl transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] sm:rounded-xl sm:p-6"
                >
                  <div className="mb-4 flex items-center gap-3 sm:mb-4 sm:gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/30 backdrop-blur-sm sm:h-10 sm:w-10">
                      <Image
                        src={industry.icon}
                        alt="icon"
                        width={16}
                        height={16}
                        className="h-4 w-4 text-white sm:h-5 sm:w-5"
                      />
                    </div>
                    <h3 className="font-oxanium text-base font-bold text-white sm:text-xl">
                      {industry.title}
                    </h3>
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-700 ${
                      isActive
                        ? "mt-3 max-h-[1000px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {" "}
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="mb-3 w-full object-cover opacity-80 sm:mb-4 sm:rounded-lg"
                    />
                    <p className="font-montserrat mb-3 text-xs leading-relaxed text-gray-300 sm:mb-4 sm:text-sm">
                      {industry.description}
                    </p>
                  </div>

                  {showCTAButton && (
                    <button className="font-montserrat text-sm font-semibold text-white transition-colors duration-300 hover:text-white/80 sm:text-base">
                      {dict?.industries?.ctaButton ?? "Start my business now"}
                    </button>
                  )}

                  <div
                    className="absolute right-0 -bottom-1 left-0 h-1 transition-all duration-700"
                    style={{
                      boxShadow: `0 0 6px 2px ${glowColor}`,
                    }}
                  />

                  <div
                    className="pointer-events-none absolute right-0 bottom-0 left-0"
                    style={{
                      height: "90%",
                      background: `linear-gradient(to top, ${glowColor}55 0%, ${glowColor}22 40%, transparent 70%)`,
                      filter: "blur(1px)",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:block">
          <div className="flex h-[500px] flex-row gap-4 xl:h-[600px] xl:gap-6">
            {industries.map((industry, index) => {
              const isActive = activeCard === index;
              const glowColor =
                industry.glowColor ||
                staticGlowColors[index % staticGlowColors.length];

              return (
                <div
                  key={industry.id}
                  onClick={() => setActiveCard(index)}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 backdrop-blur-2xl transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  style={{
                    backgroundColor: desktopCardBgColor,
                    flexGrow: isActive ? 5 : 0.7,
                    flexShrink: 1,
                    flexBasis: 0,
                  }}
                >
                  {!isActive && (
                    <div className="flex h-full w-full flex-col items-center justify-between py-10">
                      <div className="flex flex-1 items-center justify-center overflow-hidden px-2">
                        <h3
                          className="font-oxanium rotate-180 text-lg font-bold tracking-wide whitespace-nowrap text-white transition-colors xl:text-xl"
                          style={{ writingMode: "vertical-rl" }}
                        >
                          {industry.title}
                        </h3>
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-inner transition-all duration-300 group-hover:border-white/30 group-hover:bg-white/10 xl:h-14 xl:w-14">
                        <Image
                          width={56}
                          height={56}
                          src={industry.icon}
                          alt="icon"
                          className="h-6 w-6 text-white/80 transition-colors group-hover:text-white xl:h-7 xl:w-7"
                        />
                      </div>
                    </div>
                  )}

                  {isActive && (
                    <div className="flex h-full w-full">
                      {/* Sidebar */}
                      <div className="relative flex h-full w-20 min-w-[5rem] shrink-0 flex-col items-center justify-between py-8 xl:w-24 xl:min-w-[6rem] xl:py-10">
                        <div
                          className={`${
                            titlePosition === "top"
                              ? "items-baseline"
                              : "items-center"
                          } flex w-full flex-1 justify-center overflow-hidden`}
                        >
                          <h3
                            className="font-oxanium rotate-180 text-lg font-bold tracking-wide whitespace-nowrap text-white transition-colors xl:text-xl"
                            style={{ writingMode: "vertical-rl" }}
                          >
                            {industry.title}
                          </h3>
                        </div>

                        <div className="mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-inner transition-all duration-300 xl:mt-8 xl:h-12 xl:w-12 xl:rounded-2xl">
                          <Image
                            width={56}
                            height={56}
                            src={industry.icon}
                            alt="icon"
                            className="h-5 w-5 text-white transition-colors xl:h-6 xl:w-6"
                          />
                        </div>
                      </div>

                      {/* Content Area - Grid Layout */}
                      <div className="relative grid auto-cols-fr grid-cols-12 gap-3 overflow-hidden pt-8 transition-opacity delay-300 duration-500 xl:gap-6 xl:pt-10">
                        {/* Image Column */}
                        <div className="col-span-6 flex items-start overflow-hidden xl:col-span-7">
                          <img
                            src={industry.image}
                            alt={industry.title}
                            className="h-auto max-h-[400px] w-full border border-black object-cover opacity-95 transition-transform duration-1000 hover:scale-105 xl:max-h-[472px]"
                            style={{
                              maskImage:
                                "linear-gradient(to right, black 40%, transparent 95%), linear-gradient(to bottom, black 70%, transparent 100%)",
                              WebkitMaskImage:
                                "linear-gradient(to right, black 40%, transparent 95%), linear-gradient(to bottom, black 70%, transparent 100%)",
                            }}
                          />
                        </div>

                        {/* Text Column */}
                        <div className="relative z-10 col-span-6 flex flex-col overflow-hidden pr-6 xl:col-span-5 xl:pr-12">
                          <p className="font-montserrat text-sm leading-relaxed font-medium text-[#F9FAFB] lg:text-xl">
                            {industry.description}
                          </p>

                          {showCTAButton && (
                            <div className="mt-4 xl:mt-6">
                              <button className="font-montserrat text-sm font-semibold text-white transition-colors duration-300 hover:text-white/80 xl:text-base">
                                {dict?.industries?.ctaButton ??
                                  "Start my business now"}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Glow Effects */}
                  <div
                    className="absolute right-0 -bottom-3 left-0 h-1 transition-all duration-700"
                    style={{
                      boxShadow: `0 0 12px 10px ${glowColor}`,
                    }}
                  />

                  <div
                    className="pointer-events-none absolute right-0 bottom-0 left-0"
                    style={{
                      height: "15%",
                      background: `linear-gradient(to top, ${glowColor}55 0%, ${glowColor}22 40%, transparent 70%)`,
                      filter: "blur(8px)",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
