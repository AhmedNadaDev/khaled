"use client";

import React, { useEffect, useState } from "react";

import Image from "next/image";

export type CardColorVariant =
  | "blue"
  | "green"
  | "purple"
  | "pink"
  | "orange"
  | "red"
  | "cyan"
  | "yellow";

export interface FeatureCardItem {
  id?: string | number;
  title: string;
  description: string;
}

interface FeatureHubProps {
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  cards?: FeatureCardItem[];
  accentColor?: CardColorVariant | string;
  locale?: string;
  bgColor?: string;
  flipImg?: boolean;
}

const COLOR_HEX_MAP: Record<string, string> = {
  blue: "#60A5FA",
  green: "#4ADE80",
  purple: "#C084FC",
  pink: "#F472B6",
  orange: "#FB923C",
  red: "#EF4444",
  cyan: "#22D3EE",
  yellow: "#FACC15",
};

const DEFAULT_CARDS: FeatureCardItem[] = [
  {
    id: 1,
    title: "Beauty Brand Owners",
    description: "Enhance shopping with real-time simulations.",
  },
  {
    id: 2,
    title: "Cosmetic Retailers",
    description: "Deliver immersive experiences that boost sales.",
  },
  {
    id: 3,
    title: "E-commerce Platforms",
    description: "Reduce returns with accurate virtual try-on results.",
  },
  {
    id: 4,
    title: "Influencers",
    description: "Showcase products with realistic, shareable looks.",
  },
];

export default function HubBuildForMakeup({
  title = "Built For Digital Leaders",
  subtitle = "Empowering brands, retailers, and creators to reimagine the experience.",
  imageSrc = "/images/vto.png",
  cards = DEFAULT_CARDS,
  accentColor = "blue",
  bgColor = "#0C111D",
  flipImg,
  locale,
}: FeatureHubProps) {
  const displayCards = cards && cards.length > 0 ? cards : DEFAULT_CARDS;
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const mainHexColor =
    COLOR_HEX_MAP[accentColor] ||
    (accentColor.startsWith("#") ? accentColor : COLOR_HEX_MAP.cyan);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCardIndex((prevIndex) =>
        prevIndex === displayCards.length - 1 ? 0 : prevIndex + 1,
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [displayCards.length]);

  return (
    <section
      className="relative overflow-hidden sm:min-h-screen"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="pointer-events-none absolute top-52 left-1/2 z-0 h-[400px] w-full max-w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ backgroundColor: mainHexColor }}
      ></div>

      <div
        className="bg-grid-dark bg-grid-mask absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 pt-12 pb-5 sm:px-6 sm:pt-16 sm:pb-12 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="mx-auto mb-8 max-w-[1065px] text-center sm:mb-12 lg:mb-16">
          <h1 className="font-oxanium text-2xl leading-tight font-semibold tracking-[-0.02em] text-[#FAFAFA] capitalize sm:text-3xl md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="font-montserrat mx-auto mt-4 text-sm text-[#F0F1F1] sm:text-base md:text-lg lg:text-xl">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-center">
          <div className="w-full md:hidden">
            <div className="mb-6 flex justify-center">
              <ImageCard imageSrc={imageSrc} />
            </div>

            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(${locale === "ar" ? `${currentCardIndex * 100}` : `-${currentCardIndex * 100}`}%)`,
                }}
              >
                {displayCards.map((card, index) => (
                  <div
                    key={card.id || index}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <FeatureCard
                      title={card.title}
                      description={card.description}
                      accentColor={mainHexColor}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {displayCards.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    index === currentCardIndex ? "w-6" : "bg-white/30"
                  }`}
                  style={{
                    backgroundColor:
                      index === currentCardIndex ? mainHexColor : undefined,
                  }}
                  onClick={() => setCurrentCardIndex(index)}
                />
              ))}
            </div>
          </div>

          <div className="hidden md:contents">
            <div className="w-full md:w-auto md:-translate-y-8">
              {displayCards[0] && (
                <FeatureCard
                  {...displayCards[0]}
                  accentColor={mainHexColor}
                  fixed
                />
              )}
            </div>
            <div className="w-full -translate-y-16 md:w-auto">
              {displayCards[1] && (
                <FeatureCard
                  {...displayCards[1]}
                  accentColor={mainHexColor}
                  fixed
                  className="-translate-y-12"
                />
              )}
            </div>
            <div className="flex w-full justify-center md:w-auto">
              <ImageCard flipImg={flipImg} imageSrc={imageSrc} />
            </div>
            <div className="w-full -translate-y-16 md:w-auto">
              {displayCards[2] && (
                <FeatureCard
                  {...displayCards[2]}
                  accentColor={mainHexColor}
                  fixed
                  className="-translate-y-12"
                />
              )}
            </div>
            <div className="w-full md:w-auto md:-translate-y-8">
              {displayCards[3] && (
                <FeatureCard
                  {...displayCards[3]}
                  accentColor={mainHexColor}
                  fixed
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  fixed?: boolean;
  accentColor: string;
  className?: string;
}

function FeatureCard({
  title,
  description,
  fixed = false,
  accentColor,
  className = "",
}: FeatureCardProps) {
  return (
    <div
      className={[
        `group relative flex flex-col items-center justify-center overflow-hidden rounded-[16px] border bg-transparent backdrop-blur-sm transition-all duration-300`,
        "px-2 py-4 text-center",
        fixed
          ? "hidden h-[148px] w-[250px] sm:h-[307px] md:flex"
          : "h-[148px] w-full sm:h-[307px]",
        className,
      ].join(" ")}
      style={{
        borderColor: `${accentColor}40`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[16px] border border-transparent transition-colors duration-300 group-hover:border-[var(--hover-color)]"
        style={{ "--hover-color": `${accentColor}80` } as React.CSSProperties}
      ></div>

      <div
        className="absolute top-0 left-1/2 h-16 w-16 -translate-x-1/2 transform rounded-full opacity-0 blur-[20px] transition-opacity duration-300 group-hover:opacity-20"
        style={{ backgroundColor: accentColor }}
      ></div>

      <div
        className="absolute top-0 left-1/2 h-[2px] w-[80%] -translate-x-1/2 transform opacity-50 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center gap-2">
        <h3 className="font-montserrat text-sm leading-6 font-semibold text-white sm:text-lg sm:leading-7 sm:text-[#FAFAFA]">
          {title}
        </h3>
        <p className="font-montserrat text-xs leading-5 font-normal text-white sm:text-base sm:leading-6 sm:text-[#FFFFFF]">
          {description}
        </p>
      </div>

      {/* Bottom glow */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-32"
        style={{
          background: `radial-gradient(ellipse 80% 100% at 50% 100%, ${accentColor}50, transparent 70%)`,
        }}
      />
    </div>
  );
}

 

function ImageCard({
  imageSrc,
  flipImg,
}: {
  imageSrc: string;
  flipImg?: boolean;
}) {
  return (
    <div className="relative flex w-full max-w-75 items-center justify-center sm:mb-14 sm:h-[350px] md:h-[415px] md:max-w-sm md:min-w-41.5 lg:max-w-[350px]">
      
      {/* Gradient Border */}
      <div className="rounded-[12px] bg-gradient-to-r from-[#4AFF35] via-[#08FED5] via-[#18FEAD] via-[#32FE6F] to-[#02FEE4] p-[1px] drop-shadow-2xl md:bg-none">
        
        {/* Inner content */}
        <div className="relative h-[167px] md:h-[400px] w-[305px] rounded-xl bg-[#080914]/80 backdrop-blur-sm overflow-hidden">
          
          <Image
            src={imageSrc}
            alt="Feature Showcase"
            fill
            className={`${flipImg ? "scale-x-[-1]" : ""} object-cover rounded-xl`}
          />

        </div>
      </div>
    </div>
  );
}
