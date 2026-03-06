"use client";

import React, { useEffect, useRef, useState } from "react";

import GradientButton from "../button/gradient-button";
import Link from "next/link";

// --- TYPES ---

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

// --- CHILD CARD COMPONENT ---

function SpaceVisualizationCard({
  slide,
  isActive,
  locale,
}: {
  slide: SuiteCarouselSlide;
  isActive: boolean;
  locale: string;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const isRTL = locale === "ar";

  useEffect(() => {
    if (!isActive) {
      const timer = setTimeout(() => setIsFlipped(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  const exploreText = isRTL ? "اكتشف التقنية" : "Explore Technology";
  const howItWorksText = isRTL ? "كيف يعمل" : "How It Works";
  const backText = isRTL ? "عودة" : "Back";

  const features = slide.keyFeatures || [];
  const howItWorksPoints = slide.howItWorks || [];

  return (
    <div
      className={`group relative h-[600px] w-[340px] ${!isActive ? "pointer-events-none" : ""}`}
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative h-full w-full transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-2xl border border-[#74273D] bg-[#17050B] p-7 text-white"
            style={{
              boxShadow:
                "0 -15px 40px -10px rgba(236, 72, 153, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
            }}
          >
            {/* Top Glow Highlights */}
            <div className="absolute top-0 left-1/2 h-[2px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#EC4899] to-transparent shadow-[0_0_20px_rgba(236,72,153,0.8)]" />
            <div className="absolute -top-6 left-1/2 h-16 w-1/2 -translate-x-1/2 rounded-full bg-[#EC4899]/20 blur-2xl" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex-1">
                <div className="mt-2 mb-4 text-center">
                  <h2 className="text-2xl font-bold text-white drop-shadow-[0_0_12px_rgba(236,72,153,0.5)]">
                    {slide.title}
                  </h2>
                </div>
                <p className="mb-2 text-center text-sm leading-relaxed text-white/90">
                  {slide.subtitle}
                </p>
                <p className="mb-6 text-center text-sm leading-relaxed text-white/60">
                  {slide.description}
                </p>

                {features.length > 0 && (
                  <div className="mb-6 text-start">
                    <h3 className="mb-3 text-center text-xl font-medium">
                      {isRTL ? "الميزات الرئيسية" : "Key Features"}
                    </h3>
                    <ul className="m-0 list-disc space-y-2 pl-5 text-gray-200">
                      {features.map((f, i) => (
                        <li key={i} className="text-sm leading-snug">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-auto flex flex-col gap-2.5">
                <Link href={slide.link || "#"} className="w-full">
                  <GradientButton
                    variant="gradient-maroon"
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
                    if (e) e.stopPropagation();
                    setIsFlipped(true);
                  }}
                >
                  {howItWorksText}
                </GradientButton>
              </div>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-2xl border border-[#74273D] bg-[#17050B] p-7 text-white"
            style={{
              boxShadow:
                "0 -15px 40px -10px rgba(236, 72, 153, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
            }}
          >
            <div className="absolute top-0 left-1/2 h-[2px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#EC4899] to-transparent shadow-[0_0_20px_rgba(236,72,153,0.8)]" />
            <div className="absolute -top-6 left-1/2 h-16 w-1/2 -translate-x-1/2 rounded-full bg-[#EC4899]/20 blur-2xl" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex-1">
                <div className="mt-2 mb-8 text-center">
                  <h2 className="text-2xl font-bold text-white drop-shadow-[0_0_12px_rgba(236,72,153,0.5)]">
                    {isRTL ? "كيف يعمل؟" : "How It Works?"}
                  </h2>
                </div>
                <ul className="m-0 list-disc space-y-4 pl-5 text-white">
                  {howItWorksPoints.map((p, i) => (
                    <li
                      key={i}
                      className="text-sm leading-relaxed text-gray-100"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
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
                    if (e) e.stopPropagation();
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

// --- MAIN CAROUSEL COMPONENT ---

export default function SpaceVisualizationCarousel({
  title,
  description,
  slidesProp = [],
  locale = "en",
}: {
  title?: string;
  description?: string;
  slidesProp?: SuiteCarouselSlide[];
  dict?: any;
  locale?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isPaused || slidesProp.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slidesProp.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slidesProp.length, isPaused]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex]);

  const getPositionClass = (index: number) => {
    const length = slidesProp.length;
    if (length === 1) return { zIndex: 30, opacity: 1, transform: "scale(1)" };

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

  const activeSlide = slidesProp[currentIndex];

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
      className="relative overflow-hidden"
      style={{ backgroundColor: "#0d0306" }}
    >
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-52 left-1/3 h-[260px] w-[480px] opacity-75">
          <div className="h-full w-full rounded-full bg-red-900/10 blur-[229px]" />
        </div>
        <div className="absolute bottom-0 -left-40 h-[288px] w-[480px] opacity-75">
          <div className="h-full w-full rounded-full bg-pink-900/10 blur-[229px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto px-4 py-8 pb-[80px] sm:px-6 sm:py-12 md:py-16 lg:px-24">
        <div className="mb-12 text-center">
          <h1 className="font-oxanium mb-3 text-xl font-bold text-white sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
            {title}
          </h1>
          <p className="font-montserrat mx-auto max-w-2xl text-xs text-white/90 sm:text-sm md:text-base lg:text-lg">
            {description}
          </p>
        </div>

        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT MEDIA CONTENT */}
          <div className="relative mx-auto flex w-full max-w-lg justify-center lg:mx-0">
            {activeSlide?.video ? (
              <video
                ref={videoRef}
                key={`v-${currentIndex}`}
                src={activeSlide.video}
                autoPlay
                loop
                muted
                playsInline
                className="animate-in fade-in slide-in-from-right-8 h-auto w-full mix-blend-lighten duration-700"
                style={maskStyle}
              />
            ) : (
              <img
                key={`i-${currentIndex}`}
                src={
                  activeSlide?.image ||
                  "/images/gate/visualization/3d-modeling.png"
                }
                alt="Visualization"
                className="animate-in fade-in slide-in-from-right-8 h-auto w-full mix-blend-lighten duration-700"
                style={maskStyle}
              />
            )}
          </div>

          {/* RIGHT CAROUSEL CONTENT */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="relative flex h-[600px] w-full items-center justify-center"
              style={{ perspective: "1000px" }}
            >
              {slidesProp.map((slide, index) => (
                <div
                  key={slide.key}
                  className="absolute transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]"
                  style={getPositionClass(index)}
                  onClick={() =>
                    index !== currentIndex && setCurrentIndex(index)
                  }
                >
                  <SpaceVisualizationCard
                    slide={slide}
                    locale={locale}
                    isActive={index === currentIndex}
                  />
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            {slidesProp.length > 1 && (
              <div className="mt-12 flex justify-center gap-3">
                {slidesProp.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? "w-6 bg-[#EC4899] shadow-[0_0_10px_#EC4899]"
                        : "bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
