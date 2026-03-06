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

interface SuiteCarouselHandAccessoriesProps {
  title?: string;
  description?: string;
  slidesProp?: SuiteCarouselSlide[];
  dict?: {
    suiteCarouselHandAccessories?: {
      title: string;
      description: string;
      buttons: {
        explore: string;
        howItWorks: string;
      };
      slides: Array<{
        key: string;
        title: string;
        subtitle: string;
        description: string;
      }>;
    };
  };
  locale?: string;
}

const defaultSlides: SuiteCarouselSlide[] = [
  {
    key: "bracelets",
    title: "Bracelets VTO",
    subtitle: "Find the Perfect Bracelet",
    description: "Let users explore and compare bracelet styles in real time",
    image: "/images/gate/vto/slider-1.png",
    link: "/tech/bracelets",
  },
  {
    key: "rings",
    title: "Rings VTO",
    subtitle: "Shape. Define. Perfect rings.",
    description:
      "Features:\n• Natural to editorial ring styles\n• Accurate finger tracking\n• Fully browser based",
    image: "/images/gate/vto/slider-2.png",
    link: "/tech/rings",
  },
  {
    key: "bangles",
    title: "Bangles VTO",
    subtitle: "Shape. Define. Perfect bangles.",
    description:
      "Features:\n• Natural to editorial bangle styles\n• Accurate wrist tracking\n• Fully browser based",
    image: "/images/gate/vto/slider-3.png",
    link: "/tech/bangles",
  },
  {
    key: "watches",
    title: "Watches VTO",
    subtitle: "Shape. Define. Perfect watches.",
    description:
      "Features:\n• Natural to editorial watch styles\n• Accurate wrist tracking\n• Fully browser based",
    image: "/images/gate/vto/slider-3.png",
    link: "/tech/watches",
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
    <div className="bg-nova-dark border-lip-border w-[320px] max-w-sm rounded-3xl border-2 p-6 sm:w-[360px] md:w-[400px] lg:w-[440px]">
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <img
          src={slide.image}
          alt={slide.title}
          className="h-56 w-full object-cover shadow-lg md:h-72"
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
      <div className="space-y-3">
        <h3 className="font-oxanium text-lip-text text-2xl font-bold">
          {slide.title}
        </h3>
        {slide.subtitle && (
          <p className="font-montserrat text-lip-text text-base font-semibold">
            {slide.subtitle}
          </p>
        )}
        <div className="font-montserrat text-lip-text text-sm md:text-base">
          {slide.description.split("\n").map((line, index) => (
            <div key={index} className={line.startsWith("•") ? "ml-2" : ""}>
              {line}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 pt-5">
        <Link href={slide.link || "#"} className="w-full">
          <div className="relative inline-flex w-full cursor-pointer overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-teal-400">
            <div className="from-nova-dark relative inline-flex w-full cursor-pointer overflow-hidden rounded-full bg-gradient-to-b from-55% to-transparent p-[2px]">
              <button className="font-montserrat relative w-full cursor-pointer overflow-hidden rounded-full bg-black/20 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/30">
                {exploreText}
                <div className="bg-nova-gradient nova-glow absolute right-4 bottom-0 left-4 h-3"></div>
              </button>
            </div>
          </div>
        </Link>
        <button className="border-lip-gray text-lip-text font-montserrat hover:bg-lip-gray/10 relative w-full rounded-full border-2 px-6 py-3 text-sm font-semibold transition-colors">
          {howItWorksText}
          <span className="from-lip-gray/60 via-lip-text/60 to-lip-gray/60 absolute -bottom-2 left-1/2 h-3 w-36 -translate-x-1/2 bg-gradient-to-r blur-md" />
        </button>
      </div>
    </div>
  );
}

export default function SuiteCarouselHandAccessories({
  title,
  description,
  slidesProp,
  dict,
  locale,
}: SuiteCarouselHandAccessoriesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isRTL = locale === 'ar';

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Luxury On Hand, Virtually",
    description: "All your customers need to preview hand accessories realistically in one seamless digital platform",
    buttons: {
      explore: "Explore",
      details: "Details"
    },
    slides: defaultSlides
  };

  // Use provided dict or fallback to fallback data
  const carouselData = dict?.handAccessoriesSuite?.carousel || fallbackData;
  const currentTitle = title || carouselData.title;
  const currentDescription = description || carouselData.description;
  const currentSlides = slidesProp || carouselData.slides || defaultSlides;
  const buttons = carouselData.buttons;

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
      <div className="relative z-10 mx-auto px-4 py-16 sm:px-6 md:py-24 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: Title, description, image */}
          <div className="space-y-8 text-center lg:text-start">
            <div>
              <h1 className="font-oxanium mb-6 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {currentTitle}
              </h1>
              <p className="font-montserrat mx-auto max-w-xl text-base text-white/90 sm:text-lg md:text-xl lg:mx-0">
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
          <div className="relative">
            <div className="relative flex h-[600px] items-center justify-center">
              {currentSlides.map((slide, index) => {
                const position = index - currentIndex;
                const isCenter = position === 0;
                const isNext = position === 1;
                const isPrev = position === -1;

                let cardStyle: React.CSSProperties = {};
                let cardClass = "absolute transition-all duration-500 ease-out";

                if (isCenter) {
                  cardStyle = {
                    transform: "scale(1) translateX(60px)",
                    opacity: 1,
                    zIndex: 10,
                  };
                } else if (isNext) {
                  cardStyle = {
                    transform: "scale(0.8) translateX(180px)",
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
                        exploreText={buttons.explore}
                        howItWorksText={buttons.details}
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
