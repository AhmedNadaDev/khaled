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

interface SuiteCarouselNailsProps {
  title?: string;
  description?: string;
  slidesProp?: SuiteCarouselSlide[];
  dict?: any;
  locale?: string;
}

// Default slides - will be overridden by dictionary data
const defaultSlides: SuiteCarouselSlide[] = [
  {
    key: "nail-polish",
    title: "Nail Polish VTO",
    subtitle: "Color. Try. Perfect Your Nails.",
    description:
      "Let users virtually try on variety of nail polish shades, helping them find their perfect look before purchase\n\nFeatures:\n• AI detects hands with smart fingertip segmentation\n• Applies polish colors across nails\n• Adapts to skin tone, lighting conditions, and hand positions\n• Works via live camera or uploaded photos/videos",
    image: "/images/gate/vto/slider-1.png",
    link: "/tech/nail-polish",
  },
  {
    key: "press-on-nails",
    title: "Press-On Nails VTO",
    subtitle: "Instant Style. Perfect Fit",
    description:
      "Let users virtually try on press-on nail, helping them see how each design looks on their hands before purchase\n\nFeatures:\n• Wide variety of press-on styles, shapes, and lengths\n• Realistic fit and alignment for a true-to-life preview\n• Supports different skin tones and hand positions\n• Fully browser-based, no app required",
    image: "/images/gate/vto/slider-2.png",
    link: "/tech/press-on-nails",
  },
];

function Card({
  slide,
  exploreText,
  howItWorksText
}: {
  slide: SuiteCarouselSlide;
  exploreText: string;
  howItWorksText: string;
}) {
  return (
    <div className="bg-nova-dark border-lip-border w-[280px] max-w-sm rounded-3xl border-2 p-4 sm:w-[320px] md:w-[360px] lg:w-[440px]">
      <div className="relative mb-3 overflow-hidden rounded-lg">
        <img
          src={slide.image}
          alt={slide.title}
          className="h-48 w-full object-cover shadow-lg sm:h-56 md:h-72"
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
      <div className="space-y-2">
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
      <div className="flex flex-col gap-2 pt-3 sm:gap-3 sm:pt-5">
        <Link href={slide.link || "#"} className="w-full">
          <div className="relative inline-flex w-full cursor-pointer overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-teal-400">
            <div className="from-nova-dark relative inline-flex w-full cursor-pointer overflow-hidden rounded-full bg-gradient-to-b from-55% to-transparent p-[2px]">
              <button className="font-montserrat relative w-full cursor-pointer overflow-hidden rounded-full bg-black/20 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/30 sm:px-6 sm:py-3 sm:text-sm">
                {exploreText}
                <div className="bg-nova-gradient nova-glow absolute right-4 bottom-0 left-4 h-3"></div>
              </button>
            </div>
          </div>
        </Link>
        <button className="border-lip-gray text-lip-text font-montserrat hover:bg-lip-gray/10 relative w-full rounded-full border-2 px-4 py-2 text-xs font-semibold transition-colors sm:px-6 sm:py-3 sm:text-sm">
          {howItWorksText}
          <span className="from-lip-gray/60 via-lip-text/60 to-lip-gray/60 absolute -bottom-2 left-1/2 h-3 w-36 -translate-x-1/2 bg-gradient-to-r blur-md" />
        </button>
      </div>
    </div>
  );
}

export default function SuiteCarouselNails({
  title,
  description,
  slidesProp,
  dict,
  locale,
}: SuiteCarouselNailsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isRTL = locale === 'ar';

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Perfect Nails. Zero Guesswork.",
    description: "AI + AR tools to explore, try, and love every shade and style, no testers needed",
    buttons: {
      explore: "Explore",
      howItWorks: "How it works"
    },
    slides: defaultSlides.map(slide => ({
      key: slide.key,
      title: slide.title,
      subtitle: slide.subtitle || "",
      description: slide.description
    }))
  };

  const data = dict?.suiteCarouselNails || fallbackData;

  // Use dictionary slides if available, otherwise use default slides or prop slides
  const currentSlides = slidesProp || (data.slides ? data.slides.map((slide: any) => ({
    ...slide,
    image: defaultSlides.find(ds => ds.key === slide.key)?.image || slide.image,
    link: defaultSlides.find(ds => ds.key === slide.key)?.link || slide.link
  })) : defaultSlides);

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
    <div className="bg-nova-dark relative min-h-screen overflow-hidden">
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
      <div className="relative z-10 mx-auto px-4 py-12 sm:px-6 md:py-24 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: Title, description, image */}
          <div className={`space-y-6 text-center lg:text-start`}>
            <div>
              <h1 className="font-oxanium text-lip-text mb-4 text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
                {title || data.title}
              </h1>
              <p className="font-montserrat mx-auto max-w-xl text-sm text-white/90 sm:text-base md:text-lg lg:mx-0 lg:text-xl">
                {description || data.description}
              </p>
            </div>
            <div className="relative mx-auto hidden w-full max-w-sm overflow-hidden rounded-xl sm:max-w-md md:max-w-lg lg:mx-0 lg:block">
              <img
                src="/images/hub/9.png"
                alt="Woman with nails"
                className="h-auto w-full mix-blend-lighten"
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
                  target.src = "/images/hub/3.png";
                }}
              />
            </div>
          </div>

          {/* Column 2: Scale carousel of cards */}
          <div className="relative">
            <div className="relative flex h-[500px] items-center justify-center sm:h-[600px]">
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
                    transform: "scale(0.8) translateX(120px)",
                    opacity: 0.6,
                    zIndex: 5,
                  };
                } else if (isPrev) {
                  cardStyle = {
                    transform: "scale(0.6) translateX(-60px)",
                    opacity: 0.3,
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
                      <Card
                        slide={slide}
                        exploreText={data.buttons.explore}
                        howItWorksText={data.buttons.howItWorks}
                      />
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
