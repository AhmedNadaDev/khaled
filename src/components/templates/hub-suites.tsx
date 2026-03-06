"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import GradientButton from "../button/gradient-button";
import Link from "next/link";

export interface HubSuitesData {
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

// Updated type to include optional video
export type SuiteConfigMap = Record<
  number,
  { image: string; video?: string; path: string }
>;

interface HubSuitesProps {
  data?: HubSuitesData;
  locale?: string;
  showCTA?: boolean;
  suiteConfig: SuiteConfigMap;
}

export default function HubSuites({
  data,
  locale,
  showCTA = true,
  suiteConfig,
}: HubSuitesProps) {
  const defaultButtons = {
    explore: locale === "ar" ? "اكتشف" : "Explore",
    plansAndPrices: "Plans & Prices",
    tryDemo: "Try Demo",
  };

  const content = {
    title: data?.title || "Discover the Hub",
    description: data?.description || "Explore our suites",
    suites: data?.suites || [],
    buttons: { ...defaultButtons, ...data?.buttons },
  };

  const allCards = content.suites.map((suite) => ({
    ...suite,
    image: suiteConfig[suite.id]?.image || "/images/placeholder.png",
    video: suiteConfig[suite.id]?.video,
    path: suiteConfig[suite.id]?.path || "#",
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % allCards.length);
    }, 3000);
  };

  useEffect(() => {
    if (!isPaused) startTimer();
    else if (timerRef.current) clearInterval(timerRef.current);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, allCards.length]);

  const moveNext = () => {
    setCurrentIndex((prev) => (prev + 1) % allCards.length);
    startTimer();
  };

  const movePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + allCards.length) % allCards.length);
    startTimer();
  };

  if (!allCards || allCards.length === 0) return null;

  return (
    <section className="relative flex flex-col items-center justify-center md:min-h-screen ">
      <div className="from-vto-dark via-vto-dark/95 to-vto-dark absolute inset-0 bg-gradient-to-b"></div>

      <div className="mb-8 px-4 text-center sm:mb-12 lg:-mb-5">
        <h1 className="font-oxanium text-vto-text-light mx-auto mb-4 max-w-4xl text-xl leading-tight font-semibold tracking-tight sm:mb-6 sm:text-2xl md:text-3xl lg:text-4xl">
          {content.title}
        </h1>
        <p className="font-montserrat text-vto-text-secondary mx-auto mb-8 text-base sm:mb-12 sm:text-lg md:text-xl">
          {content.description}
        </p>
      </div>
      <div className="relative z-10 w-full lg:pe-32 xl:pe-50">
        <div
          className="relative mb-8 overflow-hidden sm:mb-12 lg:mb-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            onClick={movePrev}
            className="sr-only absolute top-2/5 left-4 z-20 h-[30px] w-[30px] -translate-y-1/2 transform cursor-pointer rounded-full bg-[rgba(13,18,30,0.8)] text-white transition-all hover:scale-110 sm:h-[50px] sm:w-[50px]"
            type="button"
            aria-label="Previous"
          >
            <ChevronLeft className="h-full w-full" />
          </button>

          <button
            onClick={moveNext}
            className="sr-only absolute top-2/5 right-4 z-20 h-[30px] w-[30px] -translate-y-1/2 transform cursor-pointer rounded-full bg-[rgba(13,18,30,0.8)] text-white transition-all hover:scale-110 sm:right-0 sm:h-[50px] sm:w-[50px]"
            type="button"
            aria-label="Next"
          >
            <ChevronRight className="h-full w-full" />
          </button>

          {/* Sliding track — all cards rendered side by side */}
          <div
            className="flex transition-transform duration-700 ease-in-out will-change-transform"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {allCards.map((card) => (
              <div key={card.id} className="relative min-w-full">
                <div className="relative">
                  {/* Full width image container */}
                  <div className="relative h-72 w-full overflow-hidden sm:h-80 sm:rounded-r-4xl lg:h-[480px]">
                    <svg
                      viewBox="0 0 523 89"
                      preserveAspectRatio="none"
                      className="absolute top-[-68px] left-1/2 z-[12] h-[89px] w-[120%] -translate-x-1/2 sm:hidden"
                    >
                      <ellipse
                        cx="261.5"
                        cy="44.5"
                        rx="261.5"
                        ry="44.5"
                        fill="#0B111D"
                      />
                    </svg>
                    <svg
                      viewBox="0 0 523 89"
                      preserveAspectRatio="none"
                      className="absolute bottom-[-68px] left-1/2 z-[12] h-[89px] w-[120%] -translate-x-1/2 sm:hidden"
                    >
                      <ellipse
                        cx="261.5"
                        cy="44.5"
                        rx="261.5"
                        ry="44.5"
                        fill="#0B111D"
                      />
                    </svg>

                    {card.video ? (
                      <video
                        src={card.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="max-h-[480px] w-full object-cover sm:rounded-tl-4xl sm:rounded-tr-4xl"
                        style={{ transform: "scale(-1, 1)" }}
                      />
                    ) : (
                      <img
                        src={card.image}
                        alt={`${card.title} Demo`}
                        className="max-h-[480px] w-full object-cover sm:rounded-tl-4xl sm:rounded-tr-4xl"
                        style={{ transform: "scale(-1, 1)" }}
                      />
                    )}
                  </div>

                  <div className="mt-7 px-4 text-center md:ps-10 md:text-start lg:ps-32 xl:ps-50">
                    <h3 className="font-oxanium mb-2 text-lg font-bold text-white sm:mb-3 sm:text-xl lg:text-3xl">
                      {card.title}
                    </h3>
                    {card.description.map((desc, i) => (
                      <li
                        key={i}
                        className="font-montserrat mb-3 ml-4 px-4 text-xs text-white/90 sm:mb-4 sm:text-sm md:px-0 lg:text-lg"
                      >
                        {desc}
                      </li>
                    ))}

                    <Link
                      href={card.path}
                      className="font-montserrat relative w-auto cursor-pointer overflow-hidden rounded-full py-1.5 max-sm:mx-auto max-sm:block sm:px-10"
                    >
                      <GradientButton
                        minWidth={304}
                        className="sm:h-[46px]"
                        variant="gradient2"
                      >
                        {content.buttons.explore}
                      </GradientButton>
                    </Link>
                  </div>
                </div>

                <div className="from-vto-gradient-start via-vto-gradient-end to-vto-gradient-start absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r opacity-20 blur-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
