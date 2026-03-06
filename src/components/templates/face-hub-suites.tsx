"use client";

import { useEffect, useState } from "react";

import GradientButton from "../button/gradient-button";
import Link from "next/link";

export interface FaceHubSuitesData {
  title: string;
  description: string;
  buttons?: {
    explore?: string;
    plansAndPrices?: string;
    tryDemo?: string;
  };
  suites: Suite[];
}

interface Suite {
  id: number;
  title: string;
  description: string[];
}

export type SuiteConfigMap = Record<number, { image: string; path: string }>;

interface FaceHubSuitesProps {
  data?: FaceHubSuitesData;
  locale?: string;
  showCTA?: boolean;
  suiteConfig: SuiteConfigMap;
}

export default function FaceHubSuites({
  data,
  suiteConfig,
  isRTL,
}: FaceHubSuitesProps & { isRTL: boolean }) {
  const defaultButtons = {
    explore: "Explore",
  };

  const content = {
    title: data?.title || "Discover the Complete Face Hub",
    description:
      data?.description ||
      "Built to elevate engagement, conversion, and satisfaction through precision face-based recognition",
    suites: data?.suites || [],
    buttons: { ...defaultButtons, ...data?.buttons },
  };

  const generateCards = () => {
    if (!content.suites) return [];
    return content.suites.map((suite) => ({
      ...suite,
      image:
        suiteConfig[suite.id]?.image ||
        "/images/gates/ai-tech/face-hub/banner.png",
      path: suiteConfig[suite.id]?.path || "#",
    }));
  };

  const [cards, setCards] = useState(generateCards);
  const isSingleItem = cards.length === 1;
  const currentIndex = cards.length <= 2 ? 0 : 1;
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const newCards = generateCards();
    setCards(newCards);
  }, [JSON.stringify(content.suites), JSON.stringify(suiteConfig)]);

  useEffect(() => {
    if (isPaused || isSingleItem) return;

    const interval = setInterval(() => {
      moveNext();
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused, isSingleItem]);

  const moveNext = () => {
    setCards((prev) => {
      if (prev.length <= 1) return prev;
      const newCards = [...prev];
      const first = newCards.shift();
      if (first) newCards.push(first);
      return newCards;
    });
  };

  const movePrev = () => {
    setCards((prev) => {
      if (prev.length <= 1) return prev;
      const newCards = [...prev];
      const last = newCards.pop();
      if (last) newCards.unshift(last);
      return newCards;
    });
  };

  if (!cards || cards.length === 0) return null;

  return (
    <section className="relative flex flex-col items-center justify-center px-4 md:min-h-screen">
      <div className="from-vto-dark via-vto-dark/95 to-vto-dark absolute inset-0 bg-gradient-to-b"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-8 text-center sm:mb-12 lg:mb-24">
          <h1 className="font-oxanium text-vto-text-light mx-auto mb-4 max-w-4xl text-xl leading-tight font-semibold tracking-tight sm:mb-6 sm:text-2xl md:text-3xl lg:text-4xl">
            {content.title}
          </h1>
          <p className="font-montserrat text-vto-text-secondary mx-auto mb-8 text-base sm:mb-12 sm:text-lg md:text-xl">
            {content.description}
          </p>
        </div>

        <div
          className="relative mb-8 overflow-hidden sm:mb-12 lg:mb-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {!isSingleItem && (
            <>
              <button
                onClick={movePrev}
                className={`absolute top-2/5 left-4 z-20 -translate-y-1/2 transform text-4xl font-bold text-white transition-all hover:scale-110 ${isRTL ? "rotate-180" : ""}`}
                type="button"
                aria-label="Previous"
              >
                &lt;
              </button>

              <button
                onClick={moveNext}
                className={`absolute top-2/5 right-4 z-20 -translate-y-1/2 transform text-4xl font-bold text-white transition-all hover:scale-110 ${isRTL ? "rotate-180" : ""}`}
                type="button"
                aria-label="Next"
              >
                &gt;
              </button>
            </>
          )}

          <div className="relative flex items-center justify-center gap-2 transition-transform duration-700 sm:gap-4 lg:gap-8">
            {cards.length === 2 && (
              <div
                className="pointer-events-none w-80 shrink-0 opacity-0 sm:w-96 lg:w-[500px]"
                aria-hidden="true"
              />
            )}

            {cards.map((card, index) => {
              const position = index - currentIndex;

              if (!isSingleItem && (position < -1 || position > 1)) return null;

              const isCenter = position === 0;
              const scale = isCenter
                ? 1
                : Math.max(0.6, 1 - Math.abs(position) * 0.2);

              const opacity = isCenter
                ? 1
                : Math.max(0.3, 1 - Math.abs(position) * 0.3);

              const translateX = isSingleItem ? 0 : position * 60;

              const cardStyle: React.CSSProperties = {
                transform: `scale(${scale}) translateX(${translateX}px)`,
                opacity: opacity,
                zIndex: 10 - Math.abs(position),
              };

              return (
                <div
                  key={card.id}
                  className={`${
                    isCenter ? "!block w-full" : "!hidden md:!block"
                  } group relative w-full transform transition-all duration-500 ease-in-out`}
                  style={cardStyle}
                >
                  <div
                    className={`${
                      isCenter
                        ? "w-auto lg:w-[700px]"
                        : "w-80 sm:w-96 lg:w-[500px]"
                    } ${
                      isCenter
                        ? "h-72 w-full sm:h-80 lg:h-96"
                        : "md:h-72 md:w-[500px]"
                    } relative overflow-hidden`}
                    style={{
                      borderTopLeftRadius: "32px",
                      borderTopRightRadius: "32px",
                    }}
                  >
                    <img
                      src={card.image}
                      alt={`${card.title} Demo`}
                      className="h-full w-full"
                      style={{
                        borderTopLeftRadius: "32px",
                        borderTopRightRadius: "32px",
                        transform: "scale(-1, 1)",
                      }}
                    />
                  </div>
                  <div className="mt-4 text-center md:text-start">
                    <h3
                      className={`${
                        isCenter
                          ? "mb-2 text-lg sm:mb-3 sm:text-xl lg:text-3xl"
                          : "mb-1 text-base sm:mb-2 sm:text-lg lg:text-3xl"
                      } font-oxanium font-bold text-white`}
                    >
                      {card.title}
                    </h3>
                    <ul className="list-disc ps-6">
                      {card.description.map((desc, i) => (
                        <li
                          key={i}
                          className={`${
                            isCenter
                              ? "text-xs sm:text-sm lg:text-xl"
                              : "text-xs lg:text-xl"
                          } font-montserrat mb-3 px-4 text-white/90 sm:mb-4 md:px-0`}
                        >
                          {desc}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={card.path}
                      className="font-montserrat relative mx-auto block w-auto cursor-pointer justify-self-center overflow-hidden rounded-full py-1.5 max-sm:mx-auto max-sm:block md:w-full md:px-10"
                    >
                      <GradientButton minWidth={304} variant="gradient2">
                        {content.buttons.explore}
                      </GradientButton>
                    </Link>
                  </div>
                  {isCenter && (
                    <div className="from-vto-gradient-start via-vto-gradient-end to-vto-gradient-start absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r opacity-20 blur-xl" />
                  )}
                </div>
              );
            })}

            {!isSingleItem && (
              <div className="from-vto-dark to-vto-dark pointer-events-none absolute inset-0 bg-gradient-to-r via-transparent"></div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
