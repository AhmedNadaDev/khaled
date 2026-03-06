"use client";

import { useEffect, useRef, useState } from "react";

import { EyeVRIcon } from "@/components/EyeVRIcon";
import FeaturesSection from "@/components/templates/features-section";
import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import { HeadSetIcon } from "@/components/HeadSetIcon";
import HeroTyping from "@/components/templates/hero-typing";
import Link from "next/link";
import Tag from "@/components/Tag";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import UnlockPotentialSection from "@/components/templates/unlock-potential-section";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRouter } from "next/navigation";

// CSS Keyframes for neon flicker effect
const neonStyles = `
  @keyframes flicker {
    0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }
    20%, 22%, 24%, 55% { opacity: 0.5; }
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
`;

// --- NEW COMPONENT: Floating Action Buttons ---
const FloatingActionButtons = () => {
  const gradientId = "neon-gradient-fill";

  return (
    <div className="fixed right-8 bottom-8 z-50 hidden flex-col gap-[34px] lg:flex">
      <svg width="0" height="0">
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4AFF35" />
          <stop offset="23.01%" stopColor="#32FE6F" />
          <stop offset="50.02%" stopColor="#18FEAD" />
          <stop offset="70.03%" stopColor="#08FED5" />
          <stop offset="80.04%" stopColor="#02FEE4" />
        </linearGradient>
      </svg>

      {/* Button 1: VR/Eye */}
      <button className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#0C111D] transition-transform">
        <div
          className="absolute inset-0 rounded-full blur-[5px]"
          style={{
            background:
              "linear-gradient(90deg, #4AFF35 0%, #32FE6F 23%, #18FEAD 50%, #08FED5 70%, #02FEE4 80%)",
            zIndex: -1,
          }}
        />
        <div className="cursor-pointer transition hover:rotate-6">
          <EyeVRIcon width="40" height="32" />
        </div>
      </button>

      {/* Button 2: Voice/Mic */}
      <button className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#0C111D] transition-transform">
        <div
          className="absolute inset-0 rounded-full blur-[5px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(74, 255, 53, 0.5) 0%, rgba(50, 254, 111, 0.5) 23%, rgba(24, 254, 173, 0.5) 50%, rgba(8, 254, 213, 0.5) 70%, rgba(2, 254, 228, 0.5) 80%)",
            zIndex: -1,
          }}
        />
        <div className="cursor-pointer transition hover:rotate-6">
          <HeadSetIcon width="40" height="41" />
        </div>
      </button>
    </div>
  );
};

interface HomePageClientProps {
  dict: any;
  locale: string;
}

export function HomePageClient({ dict, locale }: HomePageClientProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }, []);

  const [openFAQ, setOpenFAQ] = useState<number | null>(1);
  const [activeGate, setActiveGate] = useState<string>("vto");
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useIsMobile();
  const isRTL = locale === "ar";
  const router = useRouter();

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const gateKeys = ["vto", "ai", "assistant", "ar", "visualization"];

  const gateColors: Record<string, string> = {
    vto: "#4AA0F7", // Blue
    ai: "#51F7E1", // Cyan/Teal
    ar: "#D55F8B", // Pink/Rose
    visualization: "#FF3EE7", // Magenta
    assistant: "#51F7A1", // Green
  };

  // const nextSlide = () => {
  //   const nextIndex = (currentSlide + 1) % gateKeys.length;
  //   setCurrentSlide(nextIndex);
  //   setActiveGate(gateKeys[nextIndex] as string);
  // };

  // const prevSlide = () => {
  //   const prevIndex = (currentSlide - 1 + gateKeys.length) % gateKeys.length;
  //   setCurrentSlide(prevIndex);
  //   setActiveGate(gateKeys[prevIndex] as string);
  // };

  // useEffect(() => {
  //   if (isMobile) return;

  //   const interval = setInterval(() => {
  //     const nextIndex = (currentSlide + 1) % gateKeys.length;
  //     setCurrentSlide(nextIndex);
  //     setActiveGate(gateKeys[nextIndex] as string);
  //   }, 5000);

  //   return () => clearInterval(interval);
  // }, [currentSlide, gateKeys, isMobile]);

  // Data for each technology gate
  const gateData = {
    vto: {
      title: dict.gateDetails.vto.title,
      description: dict.gateDetails.vto.description,
      features: dict.gateDetails.vto.features,
      image: "/images/en/Group 36847.png",
      ctaText: dict.interactiveShowcase.cta,
      gradient: "from-[#4AA0F7] to-[#1E40AF]",
    },
    ai: {
      title: dict.gateDetails.ai.title,
      description: dict.gateDetails.ai.description,
      features: dict.gateDetails.ai.features,
      image: "/images/en/Group 36850.png",
      ctaText: dict.interactiveShowcase.cta,
      gradient: "from-[#51F7E1] to-[#0D9488]",
    },
    visualization: {
      title: dict.gateDetails.visualization.title,
      description: dict.gateDetails.visualization.description,
      features: dict.gateDetails.visualization.features,
      image: "/images/en/Group 36841.png",
      ctaText: dict.interactiveShowcase.cta,
      gradient: "from-[#FF3EE7] to-[#A21CAF]",
    },
    assistant: {
      title: dict.gateDetails.assistant.title,
      description: dict.gateDetails.assistant.description,
      features: dict.gateDetails.assistant.features,
      image: "/images/en/Group 36848.png",
      ctaText: dict.interactiveShowcase.cta,
      gradient: "from-[#51F7A1] to-[#059669]",
    },
    ar: {
      title: dict.gateDetails.ar.title,
      description: dict.gateDetails.ar.description,
      features: dict.gateDetails.ar.features,
      image: "/images/en/Group 36846.png",
      ctaText: dict.interactiveShowcase.cta,
      gradient: "from-[#D55F8B] to-[#BE185D]",
    },
  };

  // Shared class for consistent button styling (VTO Hubs + AI Hubs)
  const hubButtonStyle =
    "hub-btn font-montserrat block w-full rounded-lg px-3 py-2 text-center text-xs font-medium transition-all lg:text-sm";

  return (
    <>
      <style>{neonStyles}</style>

      {/* Insert Floating Buttons Component Here */}
      <FloatingActionButtons />

      <div
        className={`bg-nova-dark text-nova-text-light relative min-h-screen ${isRTL ? "rtl" : "ltr"}`}
        dir={isRTL ? "rtl" : "ltr"}
        style={{
          direction: isRTL ? "rtl" : "ltr",
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {/* Hero section with background */}
        <HeroTyping dict={dict} locale={locale} />

        {/* Tech Gates Section */}
        <section className="bg-nova-dark boxed-section relative justify-center py-16 lg:py-12">
          <div className="pointer-events-none absolute left-0 z-10 h-100 w-full max-w-200 rounded-full bg-[#4AA0F7] opacity-10 blur-[120px]"></div>
          <div>
            {/* Section Header */}
            <div className="mb-16 space-y-5 text-center">
              {/* Tech Gates Badge */}
              <Tag
                normalText={dict.hero.subtitle.split(" ")[0]}
                highlightedText={dict.hero.subtitle.split(" ")[1]}
                highlightLast
                dir={locale === "ar" ? "rtl" : "ltr"}
              />

              {/* Section Title */}
              <h2 className="font-oxanium text-center text-2xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                {dict.techGatesSection?.title ||
                  "Experience AI & AR Without Limits"}
              </h2>
            </div>

            {/* Gates Grid */}
            <div className="space-y-4">
              {/* First Row - VTO Gate (Large) + AI Tech Gate */}
              <div className="flex flex-col gap-4 lg:flex-row">
                {/* VTO Gate - Large Card */}
                <div
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) return;
                    router.push("/gate/vto");
                  }}
                  className="relative flex w-full cursor-pointer flex-col justify-evenly overflow-hidden rounded-xl border border-[#315B6A] p-6 transition-transform duration-300 hover:scale-[1.02] lg:w-1/2"
                  style={{
                    background:
                      "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                  }}
                >
                  <div
                    className={`flex ${isMobile ? "flex-col text-center" : "lg:items-between flex-col items-center lg:flex-row"} gap-6`}
                  >
                    <img
                      src="/images/vto-gate.gif"
                      alt="VTO Gate"
                      className={`${isMobile ? "h-48 w-full" : "-mx-8 -mt-5 h-35 w-full lg:w-50"} rounded-lg object-contain`}
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                        WebkitMaskComposite: "intersect",
                        maskImage:
                          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                        maskComposite: "intersect",
                      }}
                    />

                    <div
                      className={`flex-1 space-y-6 ${isMobile ? "text-center" : ""}`}
                    >
                      <div className="space-y-0">
                        <h3 className="font-oxanium text-2xl font-semibold text-white lg:text-3xl">
                          {dict.gates.vto.title}
                        </h3>
                        <p className="font-montserrat text-sm leading-5 text-white">
                          {dict.gates.vto.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* VTO Gate Hub Grid */}
                  <div className="mt-4 space-y-4 md:mt-0">
                    {/* Hub Grid - 2x3 Layout */}
                    <div className="mb-4 grid grid-cols-2 gap-4">
                      {/* Row 1 */}
                      <Link href="/hub/hair" className={hubButtonStyle}>
                        <span className="relative z-10 font-medium">
                          {dict.hubs.hair}
                        </span>
                      </Link>

                      <Link href="/hub/makeup" className={hubButtonStyle}>
                        <span className="relative z-10 font-medium">
                          {dict.hubs.makeup}
                        </span>
                      </Link>

                      {/* Row 2 */}
                      <Link href="/hub/nails" className={hubButtonStyle}>
                        <span className="relative z-10 font-medium">
                          {dict.hubs.nails}
                        </span>
                      </Link>

                      <Link href="/hub/accessories" className={hubButtonStyle}>
                        <span className="relative z-10 font-medium">
                          {dict.hubs.accessories}
                        </span>
                      </Link>

                      {/* Row 3 */}
                      <Link href="/hub/lenses" className={hubButtonStyle}>
                        <span className="relative z-10 font-medium">
                          {dict.hubs.lenses}
                        </span>
                      </Link>

                      {/* Mix'n'Match */}
                      <Link
                        href="/hub/mix-and-match"
                        className={hubButtonStyle}
                      >
                        <span className="relative z-10 font-medium">
                          {dict.hubs.mixMatch}
                        </span>
                      </Link>
                    </div>

                    {/* Smart Mirror Glam - Full Width */}
                    <Link
                      href="/smart-mirror"
                      className={`${hubButtonStyle} justify-self-center sm:w-full`}
                    >
                      <span className="relative z-10 font-medium">
                        Smart Mirror Glam
                      </span>
                    </Link>
                  </div>
                </div>

                {/* AI Tech Gate + Visualization Wrapper */}
                <div className="w-full space-y-4 lg:w-1/2">
                  {/* AI Tech Gate */}
                  <div
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest("a")) return;
                      router.push("/gate/ai-tech");
                    }}
                    className={`flex cursor-pointer flex-col justify-center rounded-xl border px-7 py-6 transition-transform duration-300 hover:scale-[1.02] ${isMobile ? "min-h-[280px] border-[#7CF79D]" : "min-h-47 border-[#1DE4D0]"}`}
                    style={{
                      background:
                        "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                    }}
                  >
                    <div
                      className={`flex gap-6 ${isMobile ? "flex-col text-center" : "h-full flex-col items-center md:flex-row lg:flex-col"} ${isRTL ? "xl:flex-col" : "xl:flex-row"}`}
                    >
                      <img
                        src="/images/ai-tech-gate.gif"
                        alt="AI Tech Gate"
                        className={`${isMobile ? "h-32 w-full" : "-mx-10 h-full w-44"} rounded-lg object-contain`}
                        style={{
                          WebkitMaskImage:
                            "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                          WebkitMaskComposite: "intersect",
                          maskImage:
                            "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                          maskComposite: "intersect",
                        }}
                      />

                      <div
                        className={`flex flex-1 flex-col ${isMobile ? "text-center" : "justify-center lg:text-center"} ${isRTL ? "" : "xl:text-left"}`}
                      >
                        <div className="space-y-0">
                          <h3 className="font-oxanium text-2xl font-semibold text-white lg:text-3xl">
                            {dict.gates.ai.title}
                          </h3>
                          <p className="font-montserrat text-[12px] leading-5 text-white">
                            {dict.gates.ai.description}
                          </p>
                        </div>
                      </div>
                      {/* {!isMobile && ( */}
                      <div className="flex flex-col items-center justify-center gap-1">
                        <div className="flex w-full flex-col items-center">
                          {/* Item 1 - Luxe Look Hub */}
                          <Link
                            href="/gate/ai-tech/luxe"
                            className="-mb-2.5 block min-w-44"
                          >
                            <span className="hub-btn font-montserrat block w-full rounded-lg px-3 py-2 text-center text-xs font-medium transition-all lg:text-sm">
                              <p className="mb-1">
                                {isRTL
                                  ? "مركز الاطلالات الفاخرة"
                                  : "Luxe Look Hub"}
                              </p>
                            </span>
                          </Link>

                          {/* Item 2 - Skin Hub */}
                          <Link
                            href="/gate/ai-tech/face"
                            className="mb-[-10px] block min-w-52"
                          >
                            <span className="hub-btn font-montserrat block w-full rounded-lg px-3 py-2 text-center text-xs font-medium transition-all lg:text-sm">
                              <p className="mb-1">
                                {isRTL ? "مركز البشرة" : "Skin Hub"}
                              </p>
                            </span>
                          </Link>

                          {/* Item 3 - Face Hub */}
                          <Link
                            href="/gate/ai-tech/face"
                            className="mb-[-10px] block min-w-60"
                          >
                            <span className="hub-btn font-montserrat block w-full rounded-lg px-3 py-2 text-center text-xs font-medium transition-all lg:text-sm">
                              {" "}
                              <p>{isRTL ? "مركز الوجه" : "Face Hub"}</p>
                            </span>
                          </Link>
                        </div>
                      </div>
                      {/* )} */}
                    </div>
                  </div>

                  {/* Visualization Tech Gate */}
                  <Link
                    href="/gate/visualization-tech"
                    className={`flex items-center justify-center rounded-xl border px-6 py-6 transition-transform duration-300 hover:scale-[1.02] ${isMobile ? "min-h-[196px] border-[#F7EC6F]" : "h-47 border-[#FF00C0]"}`}
                    style={{
                      background:
                        "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                    }}
                  >
                    <div
                      className={`flex items-center justify-center gap-6 ${isMobile ? "text-center" : "h-full"}`}
                    >
                      <video
                        src="/images/visualization.mp4"
                        autoPlay
                        loop
                        muted
                        className={`${isMobile ? "h-22 max-w-full" : "-mx-10 h-full w-44"} rounded-lg object-contain mix-blend-lighten`}
                        playsInline
                        controls={false}
                        style={{
                          WebkitMaskImage:
                            "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                          WebkitMaskComposite: "intersect",
                          maskImage:
                            "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                          maskComposite: "intersect",
                        }}
                      />

                      <div
                        className={`flex flex-1 flex-col ${isMobile ? "text-center" : "justify-center"}`}
                      >
                        <div className="space-y-2">
                          <h3 className="font-oxanium text-2xl font-semibold text-white lg:text-3xl">
                            {dict.gates.visualization.title}
                          </h3>
                          <p className="font-montserrat text-sm leading-5 text-white">
                            {dict.gates.visualization.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Second Row - AI Assistant + AR Home */}
              <div className="flex flex-col gap-4 lg:flex-row">
                {/* AI Powered Assistant Gate */}
                <Link
                  href="/gate/ai-assistant"
                  className={`flex items-center justify-center rounded-xl border p-4 transition-transform duration-300 hover:scale-[1.02] md:flex-1 ${isMobile ? "min-h-[196px] border-[#F19648]" : "border-[#1DE483] lg:h-40"}`}
                  style={{
                    background:
                      "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                  }}
                >
                  <div
                    className={`flex items-center justify-center gap-4 ${isMobile ? "text-center" : "h-full items-center"} ${locale === "ar" ? "lg:h-auto" : ""}`}
                  >
                    <video
                      src="/images/ai-powered.mp4"
                      autoPlay
                      loop
                      muted
                      className={`${isMobile ? "-ml-12 h-22 max-w-full" : "-mx-10 h-full w-44"} rounded-lg object-contain mix-blend-lighten`}
                      playsInline
                      controls={false}
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                        WebkitMaskComposite: "intersect",
                        maskImage:
                          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                        maskComposite: "intersect",
                      }}
                    />

                    <div
                      className={`flex flex-1 flex-col ${isMobile ? "text-center" : "justify-between"}`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-oxanium text-xl font-semibold text-white lg:text-3xl">
                          {dict.gates.assistant.title}
                        </h3>
                        <p className="font-montserrat text-sm leading-5 text-white">
                          {dict.gates.assistant.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>

                {/* AR Space Gate */}
                <Link
                  href="/gate/ar-home"
                  className={`flex items-center justify-center rounded-xl border border-[#A84F52] p-4 transition-transform duration-300 hover:scale-[1.02] md:flex-1 ${isMobile ? "min-h-[196px]" : "h-40"} ${locale === "ar" ? "lg:h-auto" : ""}`}
                  style={{
                    background:
                      "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                  }}
                >
                  <div
                    className={`flex items-center justify-center gap-4 ${isMobile ? "text-center" : "h-full items-center"}`}
                  >
                    <img
                      src="/images/ar-home-gate.gif"
                      alt="AR Space Gate"
                      className={`${isMobile ? "h-22 max-w-full" : "-ms-5 -me-2.5 h-full w-36"} rounded-lg object-contain`}
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                        WebkitMaskComposite: "intersect",
                        maskImage:
                          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                        maskComposite: "intersect",
                      }}
                    />

                    <div
                      className={`flex flex-1 flex-col ${isMobile ? "text-center" : "justify-between"}`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-oxanium text-xl font-semibold text-white lg:text-3xl">
                          {dict.gates.ar.title}
                        </h3>
                        <p className="font-montserrat text-sm leading-5 text-white">
                          {dict.gates.ar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ... rest of the sections (Key Features, Interactive Gates, etc.) remain unchanged ... */}
        {/* Key Features Section */}
        <FeaturesSection dict={dict} locale={locale} />

        {/* Interactive Gates Showcase Section */}
        <section className="py-20">
          <div>
            <div className="relative overflow-hidden bg-[#000817]">
              {/* ... (Video Background & Content Area same as before) ... */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover opacity-50"
              >
                <source src="/videos/gate-background.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 z-0 bg-black/20" />

              <div className="relative z-10 py-16 lg:px-20 lg:py-20">
                {/* ... (Tab Navigation & Content) ... */}
                {/* Header */}
                <div className="mb-12 text-center">
                  <h2 className="font-oxanium px-8 text-2xl leading-tight font-semibold tracking-tight text-white lg:text-4xl">
                    {dict.interactiveShowcase.title}
                  </h2>
                </div>
                {/* ... Tab Nav ... */}
                <div className="mb-12 hidden border-b-2 border-[#333741] md:block">
                  {/* ... (Same tabs as previous) ... */}
                  <div className="flex flex-wrap justify-center gap-4 lg:gap-12">
                    {gateKeys.map((gate) => (
                      <button
                        key={gate}
                        onClick={() => setActiveGate(gate)}
                        className={`px-3 py-2 pb-3.25 transition-all duration-300 ${
                          activeGate === gate
                            ? `-mb-[1.25px] border-b-2 pb-1 border-[${gateColors[gate]}]` // Note: dynamic values in Tailwind class names usually don't work without safelist, but assuming this worked before or using inline style
                            : `cursor-pointer text-white hover:border-b-2 hover:border-[${gateColors[gate]}]/50 hover:text-[${gateColors[gate]}]`
                        }`}
                        style={{
                          borderColor:
                            activeGate === gate
                              ? gateColors[gate]
                              : "transparent",
                          color: activeGate === gate ? undefined : "white",
                        }}
                      >
                        <span className="font-oxanium text-lg font-normal lg:text-2xl">
                          {dict.interactiveShowcase.tabs[gate]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                {/* ... Mobile Nav ... */}
                <div className="mb-12 flex items-center justify-center gap-2 px-8 md:hidden">
                  <button
                    onClick={() => {
                      const currentIndex = gateKeys.indexOf(activeGate);
                      const prevIndex =
                        (currentIndex - 1 + gateKeys.length) % gateKeys.length;
                      setActiveGate(gateKeys[prevIndex]!);
                    }}
                    className={`p-2 text-[#007BFF] transition-all hover:scale-110 active:scale-95 ${isRTL ? "rotate-180" : ""}`}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>

                  <div className="flex items-center justify-center">
                    {gateKeys.map((gate) => (
                      <button
                        key={gate}
                        onClick={() => setActiveGate(gate)}
                        className={`font-oxanium rounded-sm border px-8 py-2 text-lg whitespace-nowrap transition-all duration-500 lg:text-2xl ${
                          activeGate === gate
                            ? "block bg-[#051422] shadow-[0_0_20px_rgba(0,123,255,0.2)]"
                            : "hidden"
                        }`}
                        style={{
                          borderColor: gateColors[gate],
                          color: gateColors[gate],
                        }}
                      >
                        {dict.interactiveShowcase.tabs[gate]}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const currentIndex = gateKeys.indexOf(activeGate);
                      const nextIndex = (currentIndex + 1) % gateKeys.length;
                      setActiveGate(gateKeys[nextIndex]!);
                    }}
                    className={`p-2 text-[#007BFF] transition-all hover:scale-110 active:scale-95 ${isRTL ? "rotate-180" : ""}`}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
                {/* ... Mobile Nav ... */}
                {/* ... Content Area ... */}
                <div
                  className={`flex items-center px-8 ${
                    isMobile ? "flex-col text-center" : "flex-col lg:flex-row"
                  }`}
                >
                  {/* ... Visual */}
                  <div className="flex flex-1 justify-center py-4">
                    <div className="relative w-full max-w-fit">
                      {/* Ghost Image to set height */}
                      <img
                        src={
                          gateData[activeGate as keyof typeof gateData].image
                        }
                        alt="ghost"
                        className="invisible relative z-0 h-auto w-full opacity-0"
                      />

                      {/* Stacked Images */}
                      {gateKeys.map((key) => (
                        <div
                          key={key}
                          className={`absolute inset-0 top-0 left-0 z-10 h-full w-full transition-opacity duration-700 ease-in-out ${
                            activeGate === key
                              ? "opacity-100 delay-100"
                              : "pointer-events-none opacity-0"
                          }`}
                        >
                          <img
                            src={gateData[key as keyof typeof gateData].image}
                            alt=""
                            className="h-full w-full rounded-lg object-contain"
                          />
                          <div
                            className={`absolute inset-0 rounded-lg bg-gradient-to-br opacity-20 blur-3xl ${
                              gateData[key as keyof typeof gateData].gradient
                            }`}
                          ></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`flex flex-1 ${isMobile ? "text-center" : "md:ps-8"}`}
                  >
                    <div
                      key={activeGate}
                      className="animate-fade-in flex min-h-[370px] w-full flex-col justify-between gap-6"
                    >
                      <h3 className="font-oxanium text-2xl leading-tight font-semibold text-white lg:text-3xl">
                        {gateData[activeGate as keyof typeof gateData].title}
                      </h3>

                      <p className="font-montserrat text-lg leading-relaxed text-[#FFFFFFB2] md:flex-1 lg:text-xl">
                        {
                          gateData[activeGate as keyof typeof gateData]
                            .description
                        }
                      </p>

                      <Link
                        href={`/${
                          activeGate === "vto"
                            ? "gate/vto"
                            : activeGate === "ai"
                              ? "gate/ai-tech"
                              : activeGate === "visualization"
                                ? "gate/visualization-tech"
                                : activeGate === "assistant"
                                  ? "gate/ai-assistant"
                                  : "gate/ar-home"
                        }`}
                        className="mx-auto my-1 block md:m-0"
                      >
                        <GradientButton variant="explore-tech" size="xl">
                          {
                            gateData[activeGate as keyof typeof gateData]
                              .ctaText
                          }
                        </GradientButton>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <h1 className="font-oxanium text-center text-2xl font-semibold md:text-4xl">
          {locale === "ar"
            ? "دعنا نوضح لك مدى سهولة إطلاق العنان لإمكاناتك الرقمية"
            : "Let Us Show You How Easy it is to Unlock Your Digital Potential"}
        </h1>
        <UnlockPotentialSection locale={locale} />

        {/* FAQ Section */}
        <section className="bg-nova-dark boxed-section relative py-24">
          {/* ... (FAQ Code same as previous) ... */}
          <div>
            <div className={`flex flex-col items-center gap-16 lg:flex-row`}>
              {/* ... Left ... */}
              <div
                className={`flex-1 space-y-8 ${isMobile ? "text-center" : ""} lg:sticky lg:top-8 lg:self-start`}
              >
                <div className="space-y-5">
                  <div className="space-y-3">
                    <Tag highlightedText="FAQs" />
                    <h2 className="font-oxanium text-3xl leading-tight font-bold tracking-tight text-white lg:text-4xl">
                      {dict.faq.title}
                    </h2>
                  </div>
                  <p
                    className={`text-nova-gray-light font-lato max-w-2xl text-lg leading-7 ${isMobile ? "mx-auto" : ""}`}
                  >
                    {dict.faq.subtitle}
                  </p>
                </div>
                <div className="relative overflow-hidden rounded-lg">
                  <video
                    ref={videoRef}
                    src="/videos/faq.mp4"
                    poster="/images/faq.png"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-auto w-full scale-[1.3]"
                  />
                  <div className="from-nova-dark absolute top-0 right-0 left-0 h-32 bg-gradient-to-b to-transparent"></div>
                  <div className="from-nova-dark absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t to-transparent"></div>
                  <div className="from-nova-dark absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r to-transparent"></div>
                  <div className="from-nova-dark absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l to-transparent"></div>
                </div>
              </div>
              {/* ... Right ... */}
              <div className="w-full max-w-2xl flex-1">
                <div className="space-y-2">
                  {dict.faq.questions.map((item: any) => (
                    <div key={item.id}>
                      <div className="h-px bg-[#333741] md:mx-4"></div>
                      <div
                        className="flex cursor-pointer items-center justify-between rounded-lg p-4 transition-colors"
                        onClick={() => toggleFAQ(item.id)}
                      >
                        <div className={`flex flex-1 items-start`}>
                          <span className="font-lato min-w-[2rem] text-base font-semibold text-[#61646C]">
                            {String(item.id).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3
                              className={`font-lato text-start text-base leading-6 font-bold text-white`}
                            >
                              {item.question}
                            </h3>
                          </div>
                        </div>
                        <button
                          className={`ms-4 rounded-full p-3 transition-colors hover:bg-white/10`}
                        >
                          {openFAQ === item.id ? (
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              className="text-white"
                            >
                              <path
                                d="M4.16663 10.0001H15.8333"
                                stroke="currentColor"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : (
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              className="text-white"
                            >
                              <path
                                d="M9.99996 4.16675V15.8334M4.16663 10.0001H15.8333"
                                stroke="currentColor"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </button>
                      </div>
                      {openFAQ === item.id && (
                        <div className="px-4 pb-4">
                          <div className={`ms-4 pr-4 md:ms-8 md:pe-10 md:pr-0 lg:pe-20`}>
                            <p
                              className={`font-montserrat text-start text-xs leading-6 font-semibold text-[#F0F1F1]`}
                            >
                              {item.highlightedTerms
                                ? item.answer
                                    .split(" ")
                                    .map((word: string, index: number) => {
                                      const isHighlighted =
                                        item.highlightedTerms?.includes(word);
                                      return (
                                        <span key={index}>
                                          {isHighlighted ? (
                                            <span className="font-semibold text-[#F19648]">
                                              {word}
                                            </span>
                                          ) : (
                                            word
                                          )}
                                          {index <
                                          item.answer.split(" ").length - 1
                                            ? " "
                                            : ""}
                                        </span>
                                      );
                                    })
                                : item.answer}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* ... Blur ... */}
        </section>

        {/* Tech Launch Section */}
        <TechLaunchSection
          accentColor="#02FEE4"
          dict={dict}
          locale={locale}
          title={
            isRTL
              ? "هل أنت مستعد لإطلاق تقنيات نوڤاجيتس؟"
              : "Are You Ready To Launch Novagates Technologies?"
          }
          subtitle={
            isRTL
              ? "نوفر أدوات تطوير البرمجيات (SDKs) والإضافات البرمجية لضمان تكامل سلس مع مواقع الويب وتطبيقات الهاتف المحمول. سواء كنت تدير متجراً إلكترونياً أو تطبيقاً للجوال، فنحن نوفر لك الحلول المتكاملة التي تحتاجها."
              : "SDKs and plugins for smooth integration in websites & mobile applications whether you're running an online store or a mobile app, we've got you covered."
          }
          button={
            <>
              <GradientButton variant="gradient2" className="hidden sm:block">
                {locale === "ar" ? "تواصل معنا" : "Contact Us"}
              </GradientButton>
              <GradientButton
                variant="gradient2"
                className="sm:hidden"
                fullWidth={true}
              >
                {locale === "ar" ? "تواصل معنا" : "Contact Us"}
              </GradientButton>
            </>
          }
        />

        {/* Footer */}
        <Footer dict={dict} locale={locale} />
      </div>
    </>
  );
}
