"use client";
import React, { useEffect, useState } from "react";
import GradientButton from "../button/gradient-button";
import Link from "next/link";

export type SuiteCarouselSlide = {
  key: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  link?: string;
};

const slides: SuiteCarouselSlide[] = [
  {
    key: "hair",
    title: "Hair VTO",
    subtitle: "See. Try. Perfect Your Look",
    description:
      "Let users virtually try on contact lenses in different colors and styles instantly\n\nFeatures:\n• Realistic iris mapping and pupil alignment\n• Instant preview of multiple lens colors and effec\n• No app required, fully browser-based\n• Supports both daily wear and cosmetic lenses",
    image: "/images/gate/vto/slider-1.png",
    link: "/tech/hair-dye",
  },
];

function Card({ slide, dict }: { slide: SuiteCarouselSlide; dict?: { suiteCarouselHair: { buttons: { explore: string; howItWorks: string; } } } }) {
  return (
    <div className="bg-nova-dark border-lip-border w-[240px] max-w-sm rounded-3xl border-2 p-3 sm:w-[280px] sm:p-4 md:w-[320px] md:p-6 lg:w-[360px] xl:w-[400px]">
      <div className="relative mb-2 overflow-hidden rounded-lg sm:mb-3 md:mb-4">
        <img
          src={slide.image}
          alt={slide.title}
          className="h-40 w-full object-cover shadow-lg sm:h-48 md:h-56 lg:h-72"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
            WebkitMaskComposite: "intersect",
            maskImage:
              "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
            maskComposite: "intersect",
          }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/gate/vto/slider-1.png"; // Fallback image
          }}
        />
      </div>
      <div className="space-y-1 sm:space-y-2 md:space-y-3">
        <h3 className="font-oxanium text-lip-text text-lg font-bold sm:text-xl md:text-2xl">
          {slide.title}
        </h3>
        {slide.subtitle && (
          <p className="font-montserrat text-lip-text text-sm font-semibold sm:text-base">
            {slide.subtitle}
          </p>
        )}
        <div className="font-montserrat text-lip-text text-xs sm:text-sm md:text-base">
          {slide.description.split("\n").map((line, index) => (
            <div key={index} className={line.startsWith("•") ? "ml-2" : ""}>
              {line}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5 pt-2 sm:gap-2 sm:pt-3 md:gap-3 md:pt-5">
        <Link href={slide.link || "#"} className="w-full">
          <div className="relative inline-flex w-full cursor-pointer overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-teal-400">
            <div className="from-nova-dark relative inline-flex w-full cursor-pointer overflow-hidden rounded-full bg-gradient-to-b from-55% to-transparent p-[2px]">
              <button className="font-montserrat relative w-full cursor-pointer overflow-hidden rounded-full bg-black/20 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/30 sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-3">
                {dict?.suiteCarouselHair?.buttons?.explore || "Explore"}
                <div className="bg-nova-gradient nova-glow absolute right-3 bottom-0 left-3 h-2 sm:h-3"></div>
              </button>
            </div>
          </div>
        </Link>
        <button className="border-lip-gray text-lip-text font-montserrat hover:bg-lip-gray/10 relative w-full rounded-full border-2 px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-3">
          {dict?.suiteCarouselHair?.buttons?.howItWorks || "How it works"}
          <span className="from-lip-gray/60 via-lip-text/60 to-lip-gray/60 absolute -bottom-1.5 left-1/2 h-2 w-24 -translate-x-1/2 bg-gradient-to-r blur-md sm:-bottom-2 sm:h-3 sm:w-36" />
        </button>
      </div>
    </div>
  );
}

export default function SuiteCarouselHair({
  title,
  description,
  slidesProp,
  dict,
  locale,
}: {
  title?: string;
  description?: string;
  slidesProp?: SuiteCarouselSlide[];
  dict?: {
    suiteCarouselHair?: {
      title: string;
      description: string;
      slides: SuiteCarouselSlide[];
      buttons: {
        explore: string;
        howItWorks: string;
      };
    };
  };
  locale?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isRTL = locale === 'ar';
  const currentSlides = slidesProp || dict?.suiteCarouselHair?.slides || slides;
  const currentTitle = title || dict?.suiteCarouselHair?.title || "Virtual Hair Accessories, Real Impact";
  const currentDescription = description || dict?.suiteCarouselHair?.description || "Let your customers preview hair colors, styles, and accessories in one seamless digital experience";

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % currentSlides.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [currentSlides.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className={`bg-nova-dark relative min-h-screen overflow-hidden`}>
      {/* Background Blobs */}
      <div className="absolute inset-0">
        <div className="absolute -top-52 left-1/3 h-[260px] w-[480px] opacity-75">
          <div className="h-full w-full rounded-full bg-blue-500/20 blur-[229px]" />
        </div>
        <div className="absolute top-64 right-0 h-[323px] w-[295px] opacity-75">
          <div className="h-full w-full rounded-full bg-blue-500/20 blur-[229px]" />
        </div>
        <div className="absolute bottom-0 -left-40 h-[288px] w-[480px] opacity-75">
          <div className="h-full w-full rounded-full bg-blue-500/20 blur-[229px]" />
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0">
        <div className="from-nova-dark via-nova-dark/50 absolute top-0 left-0 h-[105px] w-full bg-gradient-to-b to-transparent" />
        <div className="from-nova-dark via-nova-dark/50 absolute bottom-0 left-0 h-[105px] w-full bg-gradient-to-t to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto px-4 py-8 sm:px-6 sm:py-12 md:py-16 lg:px-24 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: Title, description, image */}
          <div className="space-y-6 text-center sm:space-y-8 md:space-y-10 lg:text-start">
            <div>
              <h1 className="font-oxanium text-lip-text mb-4 text-xl leading-tight font-bold tracking-tight sm:mb-6 sm:text-2xl md:mb-8 md:text-3xl lg:text-4xl xl:text-5xl">
                {currentTitle}
              </h1>
              <p className="font-montserrat mx-auto max-w-xl text-sm text-white/90 sm:text-base md:text-lg lg:mx-0 lg:text-xl">
                {currentDescription}
              </p>
            </div>
            <div className="relative mx-auto hidden w-full max-w-sm overflow-hidden rounded-xl sm:max-w-md md:max-w-lg lg:mx-0 lg:block">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/c48c9cb028fb126851614dad3bfc2b1267b54be7?width=766"
                alt="Woman with makeup"
                className="h-auto w-full mix-blend-lighten"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                  WebkitMaskComposite: "intersect",
                  maskImage:
                    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              />
            </div>
          </div>

          {/* Column 2: Scale carousel of cards */}
          <div className="relative mt-8 sm:mt-0">
            <div className="relative flex h-[350px] items-center justify-center sm:h-[450px] md:h-[550px] lg:h-[600px]">
              {currentSlides.map((slide, index) => {
                const position = index - currentIndex;
                const isCenter = position === 0;
                const isNext = position === 1;
                const isPrev = position === -1;

                let cardStyle: React.CSSProperties = {};
                let cardClass = "absolute transition-all duration-500 ease-out";

                if (isCenter) {
                  cardStyle = {
                    transform: "scale(1) translateX(0px)",
                    opacity: 1,
                    zIndex: 10,
                  };
                } else if (isNext) {
                  cardStyle = {
                    transform: "scale(0.7) translateX(60px)",
                    opacity: 0.4,
                    zIndex: 5,
                  };
                } else if (isPrev) {
                  cardStyle = {
                    transform: "scale(0.7) translateX(-60px)",
                    opacity: 0.4,
                    zIndex: 1,
                  };
                } else {
                  cardStyle = {
                    transform: "scale(0.6) translateX(0px)",
                    opacity: 0.3,
                    zIndex: 1,
                  };
                }

                return (
                  <div key={slide.key} className={cardClass} style={cardStyle}>
                    <div className="flex justify-center">
                      <Card slide={slide} dict={dict} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
