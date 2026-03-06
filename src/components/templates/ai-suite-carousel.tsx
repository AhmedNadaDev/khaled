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
  video?: string;
  link?: string;
  howItWorks?: string[];
  keyFeatures?: string[];
};

// Default slides in case none are passed (using the generic structure)
const defaultSlides: SuiteCarouselSlide[] = [
  {
    key: "demo1",
    title: "AI Feature One",
    subtitle: "Subtitle for feature one",
    description: "Description of the first AI feature goes here.",
    image: "/images/hub/demo1.png",
    link: "#",
    keyFeatures: ["Feature A", "Feature B", "Feature C"],
  },
  {
    key: "demo2",
    title: "AI Feature Two",
    subtitle: "Subtitle for feature two",
    description: "Description of the second AI feature goes here.",
    image: "/images/hub/demo2.png",
    link: "#",
  },
];

function Card({
  slide,
  locale,
  isActive,
}: {
  slide: SuiteCarouselSlide;
  dict: any;
  locale: string;
  isActive: boolean;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const isRTL = locale === "ar";

  // Reset flip when card is not active
  useEffect(() => {
    if (!isActive) {
      const timer = setTimeout(() => setIsFlipped(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  const exploreText = isRTL ? "اكتشف التقنية" : "Explore Technology";
  const howItWorksText = isRTL ? "كيف يعمل" : "How It Works";
  const keyFeaturesText = isRTL ? "الميزات الرئيسية" : "Key Features";
  const backText = isRTL ? "عودة" : "Back";
  const howItWorksTitle = isRTL ? "كيف يعمل؟" : "How It Works?";

  const features = slide.keyFeatures || [];
  const howItWorksPoints = slide.howItWorks || [];

  return (
    <div
      className={`group relative h-[600px] w-[340px] ${
        !isActive ? "pointer-events-none" : ""
      }`}
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative h-full w-full transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT FACE */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          <div className="shadow-card-glow h-full w-full rounded-2xl border border-[#1DE4D0] bg-[#0D1E1E] p-7 text-white">
            <div className="flex h-full flex-col">
              <div className="flex-1">
                <div className="mt-2 mb-4 text-center">
                  <h2 className="text-2xl font-bold text-white drop-shadow-[0_0_15px_rgba(29,228,208,0.5)]">
                    {slide.title}
                  </h2>
                </div>
                <p className="mb-2 text-center text-sm leading-relaxed text-white">
                  {slide.subtitle}
                </p>
                <p className="mb-6 text-center text-sm leading-relaxed text-white">
                  {slide.description}
                </p>

                {features.length > 0 && (
                  <div className="mb-6 text-start">
                    <h3 className="mb-3 text-center text-xl font-medium text-gray-200">
                      {keyFeaturesText}
                    </h3>
                    <ul className="m-0 list-disc space-y-2 pl-5 text-gray-100">
                      {features.map((feature, index) => (
                        <li key={index} className="text-sm leading-snug">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-auto flex flex-col gap-2.5">
                <Link href={slide.link || "#"} className="w-full">
                  <GradientButton
                    variant="explore-tech"
                    fullWidth
                    onClick={(e) => e && e.stopPropagation()}
                  >
                    {exploreText}
                  </GradientButton>
                </Link>
                <GradientButton
                  variant="how-it-works"
                  fullWidth
                  onClick={(e) => {
                    e && e.stopPropagation();
                    setIsFlipped(true);
                  }}
                >
                  {howItWorksText}
                </GradientButton>
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="shadow-card-glow h-full w-full rounded-2xl border border-[#1DE4D0] bg-[#0D1E1E] p-7 text-white">
            <div className="flex h-full flex-col">
              <div className="flex-1">
                <div className="mt-2 mb-8 text-center">
                  <h2 className="text-2xl font-bold text-white drop-shadow-[0_0_15px_rgba(29,228,208,0.5)]">
                    {howItWorksTitle}
                  </h2>
                </div>

                <div className="mb-6 text-start">
                  <ul className="m-0 list-disc space-y-4 pl-5 text-white">
                    {howItWorksPoints.map((point, index) => (
                      <li
                        key={index}
                        className="text-sm leading-relaxed text-gray-100 sm:text-base"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-2.5">
                <Link href={slide.link || "#"} className="w-full">
                  <GradientButton
                    variant="explore-tech"
                    fullWidth
                    onClick={(e) => e && e.stopPropagation()}
                  >
                    {exploreText}
                  </GradientButton>
                </Link>
                <GradientButton
                  variant="how-it-works"
                  fullWidth
                  onClick={(e) => {
                    e && e.stopPropagation();
                    setIsFlipped(false);
                  }}
                >
                  {backText}
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AISuiteCarousel({
  title,
  description,
  slidesProp,
  dict,
  locale,
}: {
  title?: string;
  description?: string;
  slidesProp?: SuiteCarouselSlide[];
  dict?: any;
  locale?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentSlides = slidesProp || defaultSlides;

  // Auto-rotation logic
  useEffect(() => {
    if (isPaused || currentSlides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % currentSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlides.length, isPaused]);

  // Calculate 3D positions
  const getPositionClass = (index: number) => {
    const length = currentSlides.length;

    if (length === 1) {
      return {
        zIndex: 30,
        opacity: 1,
        transform: "scale(1) translateX(0) translateZ(0)",
        filter: "blur(0px)",
      };
    }

    let offset = (index - currentIndex + length) % length;

    if (offset === length - 1) offset = -1;

    if (offset === 0) {
      return {
        zIndex: 30,
        opacity: 1,
        transform: "scale(1) translateX(0) translateZ(0)",
        filter: "blur(0px)",
      };
    } else if (offset === 1) {
      return {
        zIndex: 20,
        opacity: 0.4,
        transform: "scale(0.9) translateX(370px) rotateY(20deg)",
        filter: "blur(2px)",
      };
    } else if (offset === -1) {
      return {
        zIndex: 20,
        opacity: 0.4,
        transform: "scale(0.9) translateX(-370px) rotateY(-20deg)",
        filter: "blur(2px)",
      };
    } else {
      return {
        zIndex: 10,
        opacity: 0,
        transform: "scale(0.5) translateZ(-100px)",
        filter: "blur(10px)",
      };
    }
  };

  const activeSlide = currentSlides[currentIndex];

  const maskStyle = {
    WebkitMaskImage:
      "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
    WebkitMaskComposite: "intersect",
    maskImage:
      "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
    maskComposite: "intersect",
  };

  return (
    <div
      className="relative mb-[0px] overflow-hidden sm:mb-0"
      style={{ backgroundColor: "#000d0d" }}
    >
      <div className="relative z-10 mx-auto px-4 py-8 pb-[50px] sm:px-6 sm:py-12 md:py-16 lg:px-24">
        {/* Title Section */}
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="font-oxanium text-lip-text mb-3 text-xl leading-tight font-bold tracking-tight sm:mb-4 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
            {title}
          </h1>
          <p className="font-montserrat mx-auto text-xs whitespace-nowrap text-white/90 sm:text-sm md:text-base lg:text-lg xl:text-xl">
            {description}
          </p>
        </div>

        {/* Content Section: Left Image/Video | Right Carousel */}
        <div className="relative grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left Side: Dynamic Media */}
          {/* REMOVED: Background Image Container */}

          <div className="relative mx-auto flex w-full max-w-sm flex-col items-center justify-center overflow-hidden rounded-xl sm:max-w-md md:max-w-lg lg:block">
            {activeSlide?.video ? (
              <video
                key={`video-${currentIndex}`}
                src={activeSlide.video}
                autoPlay
                loop
                muted
                playsInline
                className="animate-in slide-in-from-right-8 fade-in h-auto w-full -translate-x-5 mix-blend-lighten duration-700"
                style={maskStyle}
              />
            ) : (
              <img
                key={`img-${currentIndex}`}
                src={activeSlide?.image || "/images/hub/Frame 1984077296.png"}
                alt="Carousel image"
                className="animate-in slide-in-from-right-8 fade-in h-auto w-full mix-blend-lighten duration-700"
                style={maskStyle}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  // Fallback image
                  target.src = "/images/hub/Frame 1984077296.png";
                }}
              />
            )}
          </div>

          {/* Right Side: 3D Carousel Cards */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flex flex-col items-center">
              <div
                className="relative h-[560px] w-[340px]"
                style={{ perspective: "1000px" }}
              >
                {currentSlides.map((slide, index) => {
                  const style = getPositionClass(index);
                  const isActive = index === currentIndex;

                  return (
                    <div
                      key={slide.key}
                      className="absolute top-0 left-0 transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]"
                      style={style}
                    >
                      <div
                        onClick={() => {
                          if (!isActive) setCurrentIndex(index);
                        }}
                        className={`cursor-pointer ${
                          isActive ? "cursor-default" : ""
                        }`}
                      >
                        <Card
                          slide={slide}
                          dict={dict}
                          locale={locale || "en"}
                          isActive={isActive}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination Dots - Updated Color to Teal (#1DE4D0) */}
              <div className="z-50 mt-16 flex justify-center gap-4">
                {currentSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-3 w-3 cursor-pointer rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "scale-125 bg-[#1DE4D0] shadow-[0_0_10px_#1DE4D0]"
                        : "bg-[#D9D9D9] hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
