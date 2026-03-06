"use client";

import React, { useEffect, useRef, useState } from "react";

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

const slides: SuiteCarouselSlide[] = [
  {
    key: "plump",
    title: "Lip Plump VTO",
    subtitle: "Preview fuller, more voluminous lips.",
    description:
      "No more guessing how plumpers will look. This technology lets users visualize fuller lips by simulating.",
    image: "/images/hub/Frame 1984077296-1.png",
    link: "/hub/makeup/lip-suite/lip-plump",
    keyFeatures: [
      "Save and share functionality for social content",
      "Compatible with glosses, balms, & plumper categories",
      "Natural-to-dramatic fullness options",
      "Smooth rendering with no lag",
    ],
  },
  {
    key: "shade",
    title: "Lip Shade VTO",
    subtitle: "Try on different lipstick shades instantly using AR.",
    description:
      "Experiment with different lip colors and find your perfect match.",
    image: "/images/hub/Frame 1984077296.png",
    link: "/hub/makeup/lip-suite/lip-shade",
  },
  {
    key: "contour",
    title: "Lip Contour VTO",
    subtitle: "Visualize lip contour transformations in seconds.",
    description: "Test different lip shapes and define your perfect pout.",
    image: "/images/hub/Frame 1984077296-2.png",
    link: "/hub/makeup/lip-suite/lip-contour",
  },
];

function Card({
  slide,
  dict,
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

  useEffect(() => {
    if (!isActive) {
      const timer = setTimeout(() => setIsFlipped(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  const exploreText = isRTL ? "اكتشف التقنية" : "Explore Technology";
  const howItWorksText = isRTL ? "كيف تعمل": "How It Works";
  const keyFeaturesText = isRTL ? "الميزات الأساسية" : "Key Features";
  const backText = isRTL ? "عودة" : "Back";

  const content = {
    title: slide.title,
    subtitle: slide.subtitle || "",
    description: slide.description || "",
    features:
      slide.keyFeatures && slide.keyFeatures.length > 0
        ? slide.keyFeatures
        : slide.key === "plump"
          ? isRTL
            ? [
                "حفظ ومشاركة للمحتوى الاجتماعي",
                "متوافق مع اللمعان والمرطبات والمكبرات",
                "خيارات الامتلاء من الطبيعي إلى الدرامي",
                "عرض سلس بدون تأخير",
              ]
            : [
                "Save and share functionality for social content",
                "Compatible with glosses, balms, & plumper categories",
                "Natural-to-dramatic fullness options",
                "Smooth rendering with no lag",
              ]
          : slide.key === "shade"
            ? isRTL
              ? [
                  "تتبع الوجه بالواقع المعزز الفوري",
                  "مطابقة الألوان عالية الدقة",
                  "حفظ مظاهر قبل وبعد",
                  "لا يتطلب تثبيت تطبيق",
                ]
              : []
            : [],

    howItWorksTitle: isRTL ? "كيف يعمل؟" : "How It Works?",
    howItWorksPoints:
      slide.howItWorks && slide.howItWorks.length > 0
        ? slide.howItWorks
        : slide.key === "plump"
          ? isRTL
            ? [
                "يحلل الذكاء الاصطناعي بنية الشفاه لتطبيق تأثير الامتلاء",
                "يمكن للمستخدمين الاستمتاع بتجربة تجميل شفاه كاملة",
                "يعمل مع الكاميرا المباشرة أو الصور أو الفيديو القصير",
              ]
            : [
                "AI analyzes lip structure to apply a plumping effect",
                "Users can enjoy a full lip makeover experience that layers color, definition, and volume",
                "Works with live camera, photo, or short video",
              ]
          : slide.key === "shade"
            ? isRTL
              ? [
                  "يحدد الذكاء الاصطناعي شكل الشفاه ولون البشرة",
                  "تظهر الظلال في الوقت الفعلي عبر الكاميرا",
                  "يمكن للمستخدمين التبديل بين اللمسات النهائية",
                ]
              : [
                  "AI maps lip shape and skin tone for seamless application",
                  "Shades appear in real time via live camera or uploaded selfies/videos",
                  "Users can toggle between finishes like matte, gloss, shimmer, and more",
                ]
            : slide.key === "contour"
              ? isRTL
                ? [
                    "يكتشف الذكاء الاصطناعي حدود الشفاه في الوقت الفعلي",
                    "يتم تطبيق المحددات الافتراضية بدقة",
                    "يمكن للمستخدمين تجربة ظلال وأشكال مختلفة",
                  ]
                : [
                    "AI detects lip borders and contours in real time",
                    "Virtual liners are applied with pixel-perfect accuracy",
                    "Users can experiment with different shades and shapes",
                  ]
              : [],
  };

  return (
    <div
      className={`group relative w-[333px] sm:w-[365px] h-[546px] ${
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
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 w-[333px] sm:w-[365px] h-[546px] "
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          <div className="shadow-card-glow relative h-full w-full overflow-hidden rounded-[12px] sm:rounded-2xl border border-[#4ba0f8] bg-[#0e1727] p-7 text-white">
            {/* Top Glow Highlight */}
            <div className="absolute top-0 left-1/2 h-[2px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#4ba0f8] to-transparent shadow-[0_0_15px_rgba(75,160,248,0.8)]" />
            <div className="absolute -top-4 left-1/2 h-12 w-1/2 -translate-x-1/2 rounded-full bg-[#4ba0f8]/20 blur-xl" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex-1">
                <div className="mt-2 mb-4 text-center">
                  <h2 className="text-2xl font-bold text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                    {content.title}
                  </h2>
                </div>
                <p className="mb-2 text-center text-sm leading-relaxed text-white">
                  {content.subtitle}
                </p>
                <p className="mb-6 text-center text-sm leading-relaxed text-white/70 sm:text-white">
                  {content.description}
                </p>

                {content.features.length > 0 && (
                  <div className="mb-6 text-start">
                    <h3 className="mb-3 text-center text-xl font-medium text-gray-200">
                      {keyFeaturesText}
                    </h3>
                    <ul className="m-0 list-disc space-y-2 pl-5 text-white/70 sm:text-gray-100">
                      {content.features.map((feature, index) => (
                        <li key={index} className="text-sm leading-snug">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-auto flex flex-col gap-4 sm:gap-3">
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

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="shadow-card-glow relative h-full w-full overflow-hidden rounded-2xl border border-[#4ba0f8] bg-[#0e1727] p-7 text-white">
            {/* Top Glow Highlight */}
            <div className="absolute top-0 left-1/2 h-[2px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#4ba0f8] to-transparent shadow-[0_0_15px_rgba(75,160,248,0.8)]" />
            <div className="absolute -top-4 left-1/2 h-12 w-1/2 -translate-x-1/2 rounded-full bg-[#4ba0f8]/20 blur-xl" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex-1">
                <div className="mt-2 mb-8 text-center">
                  <h2 className="text-2xl font-bold text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                    {content.howItWorksTitle}
                  </h2>
                </div>

                <div className="mb-6 text-start">
                  <ul className="m-0 list-disc space-y-4 pl-5 text-white">
                    {content.howItWorksPoints.map((point, index) => (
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

              <div className="mt-auto flex flex-col gap-4 sm:gap-3">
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

export default function SuiteCarousel({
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentSlides = slidesProp || slides;

  useEffect(() => {
    if (isPaused || currentSlides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % currentSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlides.length, isPaused]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;

      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [currentIndex]);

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
        transform: "scale(0.9) translateX(-370px) rotateY(-5deg)",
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
      style={{ backgroundColor: "#040712" }}
    >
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

      <div className="absolute inset-0">
        <div className="from-nova-dark via-nova-dark/50 absolute top-0 left-0 h-[105px] w-full bg-gradient-to-b to-transparent" />
      </div>

      <div className="relative z-10 mx-auto px-4 py-8 pb-[50px] sm:px-6 sm:py-12 md:py-16">
        <div className="text-center sm:mb-12">
          <h1 className="font-oxanium text-lip-text mb-3 leading-tight font-semibold tracking-tight sm:mb-4 text-2xl md:text-3xl lg:text-4xl">
            {title}
          </h1>
          <p className="font-montserrat mx-auto font-medium text-white/70 sm:text-white/90 text-sm md:text-base lg:text-lg xl:text-xl">
            {description}
          </p>
        </div>

        <div className="relative grid grid-cols-1 justify-center items-center sm:gap-8 xl:grid-cols-12 lg:gap-10 xl:gap-14 2xl:gap-16">
          <div className="xl:col-span-4 flex items-center justify-center xl:justify-end">
            <div className="relative w-full max-w-[400px] lg:w-[532px] lg:h-[564px] lg:max-w-none aspect-square lg:aspect-auto flex items-center justify-center">
              <img
                className="w-full h-full object-contain opacity-50 mix-blend-screen"
                src="/images/img-container.jpg"
                alt="Image container"
                style={maskStyle}
              />
              {/* my work is here */}
              <div className="absolute inset-0 flex items-center justify-center">
                {activeSlide?.video ? (
                  <video
                    ref={videoRef}
                    key={`video-${currentIndex}`}
                    src={activeSlide.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload noplaybackrate"
                    className="animate-in fade-in w-[65%] h-auto mix-blend-lighten duration-700 object-contain"
                    style={maskStyle}
                  />
                ) : (
                  <img
                    key={`img-${currentIndex}`}
                    src={activeSlide?.image || "/images/hub/Frame 1984077296.png"}
                    alt="Carousel image"
                    className="animate-in fade-in w-[65%] h-auto mix-blend-lighten duration-700 object-contain"
                    style={maskStyle}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/images/hub/Frame 1984077296.png";
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          <div
            className="xl:col-span-8 flex items-center justify-center"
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

              {currentSlides.length > 1 && (
                <div className="z-50 mt-3 sm:mt-16 flex justify-center gap-4">
                  {currentSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-3 w-3 cursor-pointer rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "scale-125 bg-[#4ba0f8] shadow-[0_0_10px_#4ba0f8]"
                          : "bg-[#D9D9D9] hover:bg-gray-400"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
