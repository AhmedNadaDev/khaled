"use client";

import FeaturesSection from "@/components/templates/features-section";
import { Footer } from "@/components/templates/footer";
import GradientButton from "@/components/button/gradient-button";
import HeroTyping from "@/components/templates/hero-typing";
import Link from "next/link";
import NovaGatesNavbar from "@/components/nav/navbar";
import TechLaunchSection from "@/components/templates/tech-launch-section";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";

// CSS Keyframes untuk efek neon flicker
const neonStyles = `
  @keyframes flicker {
    0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
      opacity: 1;
    }
    20%, 22%, 24%, 55% {
      opacity: 0.5;
    }
  }
`;

export default function Index() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(1); // FAQ pertama terbuka default
  const [activeGate, setActiveGate] = useState<string>("vto"); // Gate yang aktif
  const isMobile = useIsMobile();

  const faqData: Array<{
    id: number;
    question: string;
    answer: string;
    highlightedTerms?: string[];
  }> = [
    {
      id: 1,
      question:
        "Can NovaGates technologies be integrated into my existing website or app?",
      answer:
        "Yes, NovaGates can be easily integrated through APIs, SDKs, and wireframes to work seamlessly with any e-commerce platform or custom application.",
      highlightedTerms: ["APIs", "SDKs", "wireframes"],
    },
    {
      id: 2,
      question: "Do VTO technologies work on all devices?",
      answer:
        "Our VTO technologies are designed to work across all modern devices including smartphones, tablets, and desktop computers. We ensure cross-platform compatibility for the best user experience.",
    },
    {
      id: 3,
      question: "How does AI enhance the user experience?",
      answer:
        "AI enhances user experience by providing personalized recommendations, real-time analysis, smart product matching, and intelligent customer support that adapts to individual user preferences and behavior patterns.",
    },
    {
      id: 4,
      question: "Can NovaGates solutions be customized to match my brand?",
      answer:
        "Absolutely! All NovaGates solutions are fully customizable to match your brand identity, including colors, logos, fonts, and overall design aesthetic to maintain brand consistency.",
    },
    {
      id: 5,
      question: "How does NovaGates help increase conversion rates?",
      answer:
        "NovaGates increases conversion rates through immersive virtual try-ons, personalized AI recommendations, interactive product visualization, and seamless user experiences that reduce purchase hesitation.",
    },
    {
      id: 6,
      question: "How secure is customer data when using NovaGates?",
      answer:
        "Customer data security is our top priority. We implement enterprise-grade encryption, comply with GDPR and CCPA regulations, and maintain strict data protection protocols to ensure your customers' information remains secure.",
    },
    {
      id: 7,
      question: "Is NovaGates suitable for small or emerging brands?",
      answer:
        "Yes! NovaGates offers flexible pricing plans and scalable solutions designed to grow with your business. We have packages suitable for startups, small businesses, and enterprise-level organizations.",
    },
  ];

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  // Data untuk Tech Launch Section
  const techLaunchDict = {
    techLaunchSection: {
      title: "Are You Ready To Launch",
      titleHighlight: "VTO Gate?",
      subtitle: "",
      description:
        "SDKs and Plugins for Smooth Integration in Websites & Mobile Applications. Whether you're running an online store or a mobile app, we've got you covered.",
      webPlatforms: "Web Platforms",
      mobilePlatforms: "Mobile Platforms",
      sdkText: "SDKs",
      bestOffer: "Best Offer",
      launchGates: {
        title: "Launch Gates",
        description:
          "Gateway to every hub and technology, anytime you need it, always within reach",
        buttonText: "Launch →",
      },
      launchHubs: {
        title: "Launch Hubs",
        description:
          "Give you full access to every technology, customized for what matters to you",
        buttonText: "Launch →",
      },
      launchTechnologies: {
        title: "Launch Technologies",
        description:
          "Advanced solutions, intelligently designed and always ready to serve your needs.",
        buttonText: "Launch →",
      },
      supportedPlatforms: "Supported Platforms",
    },
  };

  // Data untuk setiap teknologi gate
  const gateData = {
    vto: {
      title: "Real-Time Virtual Try-On Across Beauty and Style Categories",
      description:
        "Deliver immersive, real-time virtual try-on experiences across multiple beauty and style categories, including makeup, accessories, hair, lenses, and nails. Using high-fidelity AR simulation, customers can see how products look and feel instantly, helping them experiment with styles, gain confidence, and make faster purchase decisions.",
      features: [
        "Multi-category beauty & style support",
        "High-fidelity AR simulation",
        "Real-time product visualization",
        "Instant style experimentation",
      ],
      image: "/images/gate.png",
      gradient: "from-[#62B5D1] via-[#7CF79D] to-[#F7EC6F]",
      ctaText: "Explore The Gate",
    },
    ai: {
      title: "Advanced AI-Powered Personalization and Discovery",
      description:
        "Empower users with advanced AI technologies that go beyond analysis. From detecting skin conditions and traits to helping customers find the look, shop the look, or explore curated styles, this gateway delivers real-time, personalized insights and guidance. The result is smarter discovery, effortless decision-making, and deeper engagement across every touchpoint.",
      features: [
        "Skin condition & trait detection",
        "Find the look, shop the look",
        "Curated style exploration",
        "Real-time personalized insights",
      ],
      image: "/images/gate.png",
      gradient: "from-[#F19648] via-[#A44C58] to-[#62B5D1]",
      ctaText: "Explore The Gate",
    },
    visualization: {
      title: "Immersive Visualization That Inspires Confident Buying",
      description:
        "Showcase your products in interactive formats that bring them to life, from 3D models to 180°-360° spins. This immersive visualization technology helps customers see every detail, explore variations, and imagine ownership before they buy, ultimately boosting trust and conversions.",
      features: [
        "Interactive 3D product models",
        "180°-360° product spins",
        "Detail exploration & variations",
        "Ownership visualization",
      ],
      image: "/images/gate.png",
      gradient: "from-[#F7EC6F] via-[#F19648] to-[#A44C58]",
      ctaText: "Explore The Gate",
    },
    assistant: {
      title: "Smart, Adaptive AI Gateway for Personalized Guidance",
      description:
        "Enhance users journeys with an intelligent AI-powered assistant that communicates naturally via text or voice. It provides instant information, answers questions, and offers tailored guidance. The result is seamless, personalized experiences that inspire confidence, reduce friction, and build long-term trust.",
      features: [
        "Natural text & voice communication",
        "Instant information & answers",
        "Tailored guidance & recommendations",
        "Seamless personalized experiences",
      ],
      image: "/images/gate.png",
      gradient: "from-[#A44C58] via-[#62B5D1] to-[#7CF79D]",
      ctaText: "Explore The Gate",
    },
    ar: {
      title: "Augmented Reality for Smarter Living Spaces",
      description:
        "Bring homes to life with AR-powered experiences that let customers preview furniture and décor directly in their own spaces before purchase. From size and style matching to real-time placement, AR Space Gate helps eliminate guesswork, reduce returns, and inspire confident buying decisions.",
      features: [
        "AR-powered home preview",
        "Size & style matching",
        "Real-time placement",
        "Confident buying decisions",
      ],
      image: "/images/gate.png",
      gradient: "from-[#7CF79D] via-[#F7EC6F] to-[#F19648]",
      ctaText: "Explore The Gate",
    },
  };

  return (
    <>
      <style>{neonStyles}</style>
      <div className="bg-nova-dark text-nova-text-light relative min-h-screen">
        {/* Hero section with background */}
        <HeroTyping />
        {/* Tech Gates Section */}
        <section className="bg-nova-dark px-4 py-16 sm:px-6 lg:px-20 lg:py-20">
          <div className="mx-auto max-w-7xl">
            {/* Section Header */}
            <div className="mb-16 space-y-5 text-center">
              {/* Tech Gates Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-3xl bg-white/10 px-3 py-1">
                <span className="text-nova-gray-light font-montserrat text-sm font-medium">
                  Tech
                </span>
                <span className="font-montserrat bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-sm font-medium text-transparent">
                  Gates
                </span>
              </div>

              {/* Section Title */}
              <h2 className="font-oxanium text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                Enter The Universe Of Innovation Through
              </h2>
            </div>

            {/* Gates Grid */}
            <div className="space-y-4 sm:space-y-6">
              {/* First Row - VTO Gate (Large) + AI Tech Gate */}
              <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
                {/* VTO Gate - Large Card */}
                <div
                  className="relative w-full overflow-hidden rounded-xl border border-[#61B3D0] p-3 pb-6 sm:p-4 lg:w-1/2"
                  style={{
                    background:
                      "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                  }}
                >
                  <div
                    className={`flex ${isMobile ? "flex-col text-center" : "flex-col items-start lg:flex-row"} gap-3 sm:gap-4`}
                  >
                    <img
                      src="/images/vto-gate.gif"
                      alt="VTO Gate"
                      className={`${isMobile ? "h-40 w-full sm:h-48" : "h-32 w-full lg:w-36"} rounded-lg object-cover`}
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
                      className={`flex-1 space-y-3 sm:space-y-4 ${isMobile ? "text-center" : ""}`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-oxanium text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                          VTO Gate
                        </h3>
                        <p className="font-montserrat text-sm leading-5 text-white sm:text-base">
                          {isMobile
                            ? "Step into a new era of shopping with real-time Virtual Try-ons for beauty and style exploration."
                            : "Step into a new era of shopping with real-time Virtual Try-ons that let customers explore beauty and style like never before."}
                        </p>
                      </div>

                      <Link
                        href={"/gate/vto"}
                        className={`font-montserrat bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-sm font-bold text-transparent transition-opacity hover:opacity-80 ${isMobile ? "inline-block" : ""}`}
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>

                  {/* VTO Gate Hub Tags */}
                  <div
                    className={`relative mt-4 flex flex-row items-center justify-between sm:mt-6 ${isMobile ? "flex-col gap-3 sm:gap-4" : ""}`}
                  >
                    <div
                      className={`flex flex-col gap-2 sm:gap-3 ${isMobile ? "items-center" : ""}`}
                    >
                      <Link
                        href="/hub/makeup"
                        className={`font-montserrat rounded-full bg-white/10 px-3 py-2 text-center text-xs text-white transition-colors hover:bg-white/20 sm:text-sm ${isMobile ? "w-full break-words" : ""}`}
                      >
                        Makeup Hub
                      </Link>
                      <Link
                        href="/hub/accessories"
                        className={`font-montserrat rounded-full bg-white/10 px-3 py-2 text-center text-xs text-white transition-colors hover:bg-white/20 sm:text-sm ${isMobile ? "w-full break-words" : ""}`}
                      >
                        Accessories Hub
                      </Link>
                      <span
                        className={`font-montserrat rounded-full bg-white/10 px-3 py-2 text-center text-xs text-white sm:text-sm ${isMobile ? "w-full break-words" : ""}`}
                      >
                        Mix'nMatch Hub
                      </span>
                    </div>

                    {/* Connection Lines SVGs - Hidden on mobile */}
                    {!isMobile && (
                      <div className="relative mb-6 flex flex-1 items-center justify-center">
                        <svg
                          className="absolute right-1/8"
                          width="78"
                          height="134"
                          viewBox="0 0 78 134"
                          fill="none"
                        >
                          <path
                            d="M1 67H29.0759C33.4942 67 37.076 63.4183 37.076 59V21C37.076 16.5817 40.6577 13 45.0759 13H77"
                            stroke="#323C55"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M1 66.9999H37.0759C37.0759 66.9999 37.076 66.9999 37.076 67V67C37.076 67 37.076 67 37.076 67H77"
                            stroke="#323C55"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M1 67H29.0759C33.4942 67 37.0759 70.5817 37.0759 75V125C37.0759 129.418 40.6577 133 45.0759 133H77"
                            stroke="#323C55"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>

                        <div className="font-montserrat mb-4 text-center font-semibold text-white">
                          VTO Gate
                        </div>

                        <svg
                          className="absolute left-1/8"
                          width="77"
                          height="122"
                          viewBox="0 0 77 122"
                          fill="none"
                        >
                          <path
                            d="M76.5 55H48.4241C44.0058 55 40.424 51.4183 40.424 47V9C40.424 4.58172 36.8423 1 32.4241 1H0.499998"
                            stroke="#323C55"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M76.5 54.9999H40.4241C40.4241 54.9999 40.424 54.9999 40.424 55V55C40.424 55 40.424 55 40.424 55H0.499998"
                            stroke="#323C55"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M76.5 55H48.4241C44.0058 55 40.4241 58.5817 40.4241 63V113C40.4241 117.418 36.8423 121 32.4241 121H0.5"
                            stroke="#323C55"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}

                    <div
                      className={`flex flex-col gap-2 sm:gap-3 ${isMobile ? "items-center" : ""}`}
                    >
                      <Link
                        href="/hub/hair"
                        className={`font-montserrat rounded-full bg-white/10 px-3 py-2 text-center text-xs text-white transition-colors hover:bg-white/20 sm:text-sm ${isMobile ? "w-full break-words" : ""}`}
                      >
                        Hair Hub
                      </Link>
                      <Link
                        href="/hub/nails"
                        className={`font-montserrat rounded-full bg-white/10 px-3 py-2 text-center text-xs text-white transition-colors hover:bg-white/20 sm:text-sm ${isMobile ? "w-full break-words" : ""}`}
                      >
                        Nails Hub
                      </Link>
                      <Link
                        href="/hub/lenses"
                        className={`font-montserrat rounded-full bg-white/10 px-3 py-2 text-center text-xs text-white transition-colors hover:bg-white/20 sm:text-sm ${isMobile ? "w-full break-words" : ""}`}
                      >
                        Lenses Hub
                      </Link>
                    </div>
                  </div>
                </div>

                {/* AI Tech Gate */}
                <div className="w-full space-y-3 sm:space-y-4 lg:w-1/2">
                  <div
                    className="min-h-[260px] overflow-hidden rounded-xl border border-[#7CF79D] p-3 pb-8 sm:min-h-[240px] sm:p-4"
                    style={{
                      background:
                        "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                    }}
                  >
                    <div
                      className={`flex h-full gap-3 ${isMobile ? "flex-col text-center" : "flex-col md:flex-row"}`}
                    >
                      <img
                        src="/images/ai-tech-gate.gif"
                        alt="AI Tech Gate"
                        className={`${isMobile ? "h-36 w-full sm:h-40" : "h-28 w-28"} rounded-lg object-cover`}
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
                        className={`flex flex-1 flex-col justify-between ${isMobile ? "text-center" : ""}`}
                      >
                        <div className="space-y-2">
                          <h3 className="font-oxanium text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                            AI Tech Gate
                          </h3>
                          <p className="font-montserrat text-sm leading-5 text-white sm:text-base">
                            {isMobile
                              ? "Unlock deeper personalized shopping experiences through AI-powered analysis."
                              : "Unlock deeper personalized shopping experiences through advanced analysis powered by AI."}
                          </p>
                        </div>

                        <Link
                          href={"/gate/ai-tech"}
                          className={`font-montserrat bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-sm font-bold text-transparent transition-opacity hover:opacity-80 ${isMobile ? "inline-block" : "self-start"}`}
                        >
                          Learn More
                        </Link>
                      </div>
                      {!isMobile && (
                        <div className="flex flex-col items-center gap-1">
                          <div className="flex w-full flex-col items-center">
                            <span className="font-montserrat mb-[-10px] w-35 rounded-lg border border-white/40 bg-slate-900 px-3 py-2 text-center text-sm text-white">
                              Skin Hub
                            </span>
                            <span className="font-montserrat mb-[-10px] w-40 rounded-lg border border-white/40 bg-slate-900 px-3 py-2 text-center text-sm text-white">
                              Face Hub
                            </span>
                            <span className="font-montserrat mb-[-10px] w-45 rounded-lg border border-white/40 bg-slate-900 px-3 py-2 text-center text-sm text-white">
                              Luxe Look
                            </span>
                            <span className="font-montserrat mb-[-10px] w-50 rounded-lg border border-white/40 bg-slate-900 px-3 py-2 text-center text-sm text-white">
                              Voice Command
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Visualization Tech Gate */}
                  <div
                    className="min-h-[260px] overflow-hidden rounded-xl border border-[#F7EC6F] p-3 pb-8 sm:min-h-[240px] sm:p-4 lg:h-40"
                    style={{
                      background:
                        "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                    }}
                  >
                    <div
                      className={`flex h-full gap-3 ${isMobile ? "flex-col text-center" : ""}`}
                    >
                      <video
                        src="/images/visualization.mp4"
                        autoPlay
                        loop
                        muted
                        className={`${isMobile ? "h-36 w-full sm:h-40" : "h-full w-28"} rounded-lg object-cover`}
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
                        className={`flex flex-1 flex-col justify-between ${isMobile ? "text-center" : ""}`}
                      >
                        <div className="space-y-2">
                          <h3 className="font-oxanium text-lg font-bold text-white sm:text-xl lg:text-2xl">
                            Visualization Tech Gate
                          </h3>
                          <p className="font-montserrat text-sm leading-5 text-white sm:text-base">
                            {isMobile
                              ? "Bring products to life through immersive 3D views and 360° spins for interactive detail exploration."
                              : "Bring products to life through immersive 3D views for a closer, interactive look at every detail."}
                          </p>
                        </div>

                        <Link
                          href="/gate/visualization-tech"
                          className={`font-montserrat bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-sm font-bold text-transparent transition-opacity hover:opacity-80 ${isMobile ? "inline-block" : "self-start"}`}
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Second Row - AI Assistant + AR Home */}
              <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
                {/* AI Powered Assistant Gate */}
                <div
                  className="min-h-[260px] flex-1 overflow-hidden rounded-xl border border-[#F19648] p-3 pb-8 sm:min-h-[240px] sm:p-4 lg:h-40"
                  style={{
                    background:
                      "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                  }}
                >
                  <div
                    className={`flex h-full gap-3 ${isMobile ? "flex-col text-center" : ""}`}
                  >
                    <video
                      src="/images/ai-powered.mp4"
                      autoPlay
                      loop
                      muted
                      className={`${isMobile ? "h-36 w-full sm:h-40" : "h-28 w-28"} rounded-lg object-cover`}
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
                      className={`flex flex-1 flex-col justify-between ${isMobile ? "text-center" : ""}`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-oxanium text-lg font-bold text-white sm:text-xl lg:text-2xl">
                          AI Powered Assistant Gate
                        </h3>
                        <p className="font-montserrat text-sm leading-5 text-white sm:text-base">
                          {isMobile
                            ? "Elevate customer journeys with a smart assistant that understands and guides every step."
                            : "Elevate customer journeys with a smart assistant that understands and guides every step."}
                        </p>
                      </div>

                      <Link
                        href={"/gate/ai-assistant"}
                        className={`font-montserrat bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-sm font-bold text-transparent transition-opacity hover:opacity-80 ${isMobile ? "inline-block" : "self-start"}`}
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>

                {/* AR Space Gate */}
                <div
                  className="min-h-[260px] flex-1 overflow-hidden rounded-xl border border-[#A84F52] p-3 pb-8 sm:min-h-[240px] sm:p-4 lg:h-40"
                  style={{
                    background:
                      "radial-gradient(142.82% 50% at 50% 50%, rgba(42, 60, 102, 0.50) 0%, rgba(12, 17, 29, 0.00) 100%)",
                  }}
                >
                  <div
                    className={`flex h-full gap-3 ${isMobile ? "flex-col text-center" : ""}`}
                  >
                    <img
                      src="/images/ar-home-gate.gif"
                      alt="AR Space Gate"
                      className={`${isMobile ? "h-36 w-full sm:h-40" : "h-full w-24"} rounded-lg object-cover`}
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
                      className={`flex flex-1 flex-col justify-between ${isMobile ? "text-center" : ""}`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-oxanium text-lg font-bold text-white sm:text-xl lg:text-2xl">
                          AR Space Gate
                        </h3>
                        <p className="font-montserrat text-sm leading-5 text-white sm:text-base">
                          {isMobile
                            ? "Redefine home shopping with AR previews that place furniture directly in customer spaces."
                            : "Redefine home shopping with AR previews that place furniture and décor directly in the customer's space."}
                        </p>
                      </div>

                      <Link
                        href={"/gate/ar-home"}
                        className={`font-montserrat bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-sm font-bold text-transparent transition-opacity hover:opacity-80 ${isMobile ? "inline-block" : "self-start"}`}
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Gates Showcase Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div
              className="relative overflow-hidden rounded-3xl bg-[#000816]"
              style={{
                backgroundImage:
                  "url('https://api.builder.io/api/v1/image/assets/TEMP/c5819aab2b30118420d847152b6b5081d4fa6248?width=2560')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Content Container */}
              <div className="relative z-10 py-16 lg:py-20">
                {/* Header */}
                <div className="mb-12 text-center">
                  <h2 className="font-oxanium px-8 text-3xl leading-tight font-bold tracking-tight text-white lg:text-4xl xl:text-5xl">
                    Open The Gates To The Next Gen AI, AR, VR & VTO Experiences
                  </h2>
                </div>

                {/* Tab Navigation */}
                <div className="mb-12 border-b-2 border-[#333741] px-8">
                  <div className="flex flex-wrap justify-center gap-4 pb-4 lg:gap-12">
                    <button
                      onClick={() => setActiveGate("vto")}
                      className={`px-3 py-2 pb-3 transition-all duration-300 ${
                        activeGate === "vto"
                          ? "border-b-2 border-[#65BDCB] text-[#65BDCB]"
                          : "text-white hover:border-b-2 hover:border-[#65BDCB]/50 hover:text-[#65BDCB]"
                      }`}
                    >
                      <span className="font-oxanium text-lg font-normal lg:text-2xl">
                        VTO Gate
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveGate("ai")}
                      className={`px-3 py-2 pb-3 transition-all duration-300 ${
                        activeGate === "ai"
                          ? "border-b-2 border-[#65BDCB] text-[#65BDCB]"
                          : "text-white hover:border-b-2 hover:border-[#65BDCB]/50 hover:text-[#65BDCB]"
                      }`}
                    >
                      <span className="font-oxanium text-lg font-normal lg:text-2xl">
                        AI Tech Gate
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveGate("visualization")}
                      className={`px-3 py-2 pb-3 transition-all duration-300 ${
                        activeGate === "visualization"
                          ? "border-b-2 border-[#65BDCB] text-[#65BDCB]"
                          : "text-white hover:border-b-2 hover:border-[#65BDCB]/50 hover:text-[#65BDCB]"
                      }`}
                    >
                      <span className="font-oxanium text-lg font-normal lg:text-2xl">
                        Visualization Tech Gate
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveGate("assistant")}
                      className={`px-3 py-2 pb-3 transition-all duration-300 ${
                        activeGate === "assistant"
                          ? "border-b-2 border-[#65BDCB] text-[#65BDCB]"
                          : "text-white hover:border-b-2 hover:border-[#65BDCB]/50 hover:text-[#65BDCB]"
                      }`}
                    >
                      <span className="font-oxanium text-lg font-normal lg:text-2xl">
                        AI Assistant Gate
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveGate("ar")}
                      className={`px-3 py-2 pb-3 transition-all duration-300 ${
                        activeGate === "ar"
                          ? "border-b-2 border-[#65BDCB] text-[#65BDCB]"
                          : "text-white hover:border-b-2 hover:border-[#65BDCB]/50 hover:text-[#65BDCB]"
                      }`}
                    >
                      {/* <span className="font-oxanium text-lg font-normal lg:text-2xl">
                        AR Space Gate
                      </span> */}
                    </button>
                  </div>
                </div>

                {/* Content Area */}
                <div
                  className={`flex items-center gap-8 px-8 lg:gap-24 ${isMobile ? "flex-col text-center" : "flex-col lg:flex-row"}`}
                >
                  {/* Left Visual */}
                  <div className="flex flex-1 justify-center">
                    <div className="relative w-full max-w-md lg:max-w-lg">
                      {/* Dynamic Gate Visual */}
                      <div className="relative transition-all duration-500 ease-in-out">
                        <img
                          key={activeGate}
                          src={
                            gateData[activeGate as keyof typeof gateData].image
                          }
                          alt={`${gateData[activeGate as keyof typeof gateData].title} Visual`}
                          className="h-auto w-full rounded-lg transition-all duration-500 ease-in-out"
                        />

                        {/* Dynamic Gradient Overlay based on active gate */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${gateData[activeGate as keyof typeof gateData].gradient} rounded-lg opacity-20 blur-3xl transition-all duration-500 ease-in-out`}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div
                    className={`flex-1 space-y-8 ${isMobile ? "text-center" : "lg:pl-8"}`}
                  >
                    <div className="space-y-6 transition-all duration-500 ease-in-out">
                      <h3 className="font-oxanium text-2xl leading-tight font-bold text-white transition-all duration-500 ease-in-out lg:text-3xl">
                        {gateData[activeGate as keyof typeof gateData].title}
                      </h3>

                      <p className="font-montserrat text-lg leading-relaxed text-white transition-all duration-500 ease-in-out lg:text-xl">
                        {
                          gateData[activeGate as keyof typeof gateData]
                            .description
                        }
                      </p>

                      {/* Features List - Hidden for now */}
                      {/* <div className="space-y-3 transition-all duration-500 ease-in-out">
                      <h4 className="text-white font-oxanium font-semibold text-lg">
                        Key Features:
                      </h4>
                      <ul className="space-y-2">
                        {gateData[activeGate as keyof typeof gateData].features.map((feature, index) => (
                          <li key={`${activeGate}-${index}`} className="flex items-center gap-3 animate-fadeIn">
                            <div className="w-2 h-2 bg-[#65BDCB] rounded-full"></div>
                            <span className="text-white/80 font-montserrat text-base">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div> */}
                    </div>

                    {/* CTA Button */}
                    <Link
                      href={`/${activeGate === "vto" ? "gate/vto" : activeGate === "ai" ? "gate/ai-tech" : activeGate === "visualization" ? "gate/visualization-tech" : activeGate === "assistant" ? "gate/ai-assistant" : "gate/ar-home"}`}
                      className="pt-6"
                    >
                      <button
                        className={`bg-nova-dark border-nova-purple font-montserrat relative overflow-hidden rounded-full border-2 px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:opacity-90 lg:text-lg ${isMobile ? "mx-auto" : ""}`}
                      >
                        {gateData[activeGate as keyof typeof gateData].ctaText}
                        <div className="bg-nova-gradient absolute bottom-0 left-4 h-3 w-72 blur-md"></div>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Background decorative elements */}
              <div className="pointer-events-none absolute top-0 left-0 h-full w-full overflow-hidden">
                <div className="absolute top-20 right-20 h-4 w-4 animate-pulse rounded-full bg-cyan-400 opacity-60"></div>
                <div className="animation-delay-1000 absolute top-40 left-32 h-3 w-3 animate-pulse rounded-full bg-blue-400 opacity-40"></div>
                <div className="animation-delay-2000 absolute right-40 bottom-32 h-2 w-2 animate-pulse rounded-full bg-cyan-300 opacity-50"></div>
                <div className="animation-delay-3000 absolute bottom-20 left-20 h-6 w-6 animate-pulse rounded-full bg-cyan-500 opacity-30"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <FeaturesSection />
        {/* Full Screen Image Section */}
        {/* <div className="relative w-full h-screen overflow-hidden"> */}
        {/* Full screen image */}
        <img
          src={isMobile ? "/images/Section(7).png" : "/images/Section (1).png"}
          alt="Section Image"
          className="inset-0 h-full w-full object-cover"
          style={{
            userSelect: "none",
            WebkitUserSelect: "none",
            MozUserSelect: "none",
            msUserSelect: "none",
            pointerEvents: "none",
          }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          draggable={false}
        />

        {/* Transparent overlay to prevent inspect and drag */}
        <div
          className="absolute inset-0 z-10 bg-transparent"
          style={{
            userSelect: "none",
            pointerEvents: "none",
            WebkitUserSelect: "none",
            MozUserSelect: "none",
            msUserSelect: "none",
          }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
        {/* </div> */}

        {/* Tech Launch Section */}
        <TechLaunchSection dict={techLaunchDict} locale="en" />

        {/* FAQ Section */}
        <section className="bg-nova-dark relative px-4 py-24 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center gap-16 lg:flex-row">
              {/* Left Content */}
              <div
                className={`flex-1 space-y-8 ${isMobile ? "text-center" : ""}`}
              >
                {/* Header */}
                <div className="space-y-5">
                  <div className="space-y-3">
                    {/* FAQs Badge */}
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-3xl bg-white/10 px-3 py-1 ${isMobile ? "mx-auto" : ""}`}
                    >
                      <span className="font-lato bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] bg-clip-text text-base font-semibold text-transparent">
                        FAQs
                      </span>
                    </div>

                    {/* Main Heading */}
                    <h2 className="font-oxanium text-3xl leading-tight font-bold tracking-tight text-white lg:text-4xl">
                      Everything You Need To Know
                    </h2>
                  </div>

                  {/* Supporting Text */}
                  <p
                    className={`text-nova-gray-light font-lato max-w-2xl text-lg leading-7 ${isMobile ? "mx-auto" : ""}`}
                  >
                    A spark of innovation, sealed in every solution. Uncover
                    what powers Novagates and how it can illuminate your brand's
                    journey.
                  </p>
                </div>

                {/* FAQ Image Container */}
                <div
                  className={`relative max-w-xl ${isMobile ? "mx-auto" : ""}`}
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src="/images/faq.png"
                      alt="FAQ Illustration"
                      className="h-auto w-full object-cover"
                    />

                    {/* Gradient Overlays */}
                    <div className="from-nova-dark absolute top-0 right-0 left-0 h-14 bg-gradient-to-b to-transparent"></div>
                    <div className="from-nova-dark absolute right-0 bottom-0 left-0 h-8 bg-gradient-to-t to-transparent"></div>
                    <div className="from-nova-dark absolute top-0 bottom-0 left-0 w-14 bg-gradient-to-r to-transparent"></div>
                    <div className="from-nova-dark absolute top-0 right-0 bottom-0 w-14 bg-gradient-to-l to-transparent"></div>
                  </div>

                  {/* Ask a Question Button - Hidden for now */}
                  {/* <div className="mt-8">
                  <button className="w-full bg-nova-dark border-2 border-nova-purple rounded-full px-6 py-3 text-white font-montserrat font-bold text-sm hover:opacity-90 transition-opacity relative overflow-hidden">
                    Ask a Question
                    <div className="absolute bottom-0 left-4 w-80 h-3 bg-nova-gradient blur-md"></div>
                  </button>
                </div> */}
                </div>
              </div>

              {/* Right Content - FAQ List */}
              <div className="w-full max-w-2xl flex-1">
                <div className="space-y-2">
                  {/* FAQ Items */}
                  {faqData.map((item) => (
                    <div key={item.id}>
                      <div
                        className="flex cursor-pointer items-center justify-between rounded-lg p-4 transition-colors hover:bg-white/5"
                        onClick={() => toggleFAQ(item.id)}
                      >
                        <div className="flex flex-1 items-start gap-4">
                          <span className="text-secondary font-lato min-w-[2rem] text-base font-semibold">
                            {String(item.id).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="font-lato text-base leading-6 font-bold text-white">
                              {item.question}
                            </h3>
                          </div>
                        </div>

                        <button className="ml-4 rounded-full p-3 transition-colors hover:bg-white/10">
                          {openFAQ === item.id ? (
                            // Minus icon when open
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
                            // Plus icon when closed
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

                      {/* Collapsible Answer */}
                      {openFAQ === item.id && (
                        <div className="px-4 pb-4">
                          <div className="ml-12 pr-4">
                            <p className="font-montserrat text-base leading-6 text-white/80">
                              {item.highlightedTerms
                                ? item.answer.split(" ").map((word, index) => {
                                    const cleanWord = word.replace(
                                      /[.,!?]/g,
                                      "",
                                    );
                                    const isHighlighted =
                                      item.highlightedTerms?.includes(
                                        cleanWord,
                                      );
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

                      {/* Separator */}
                      {item.id < faqData.length && (
                        <div className="mx-4 h-px bg-[#333741]"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Background Blur Effect */}
          <div className="pointer-events-none absolute right-0 bottom-0 opacity-75">
            <svg
              width="360"
              height="597"
              viewBox="0 0 766 1515"
              fill="none"
              className="transform"
            >
              <g opacity="0.75" filter="url(#filter0_f_766_12689)">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M631.612 490.487C671.903 501.153 709.815 517.163 741.511 557.819C777.699 604.236 820.025 657.593 819.239 731.149C818.458 804.283 769.106 844.672 737.868 898.734C703.87 957.574 682.026 1051.99 631.612 1055.87C580.745 1059.79 544.815 980.412 514.457 915.922C489.158 862.18 484.497 797.469 478.752 731.149C471.517 647.63 439.552 547.45 477.378 487.897C515.205 428.342 578.901 476.533 631.612 490.487Z"
                  fill="#0B4884"
                />
              </g>
              <defs>
                <filter
                  id="filter0_f_766_12689"
                  x="0.916687"
                  y="0.509705"
                  width="1276.67"
                  height="1513.83"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="229.167"
                    result="effect1_foregroundBlur_766_12689"
                  />
                </filter>
              </defs>
            </svg>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
