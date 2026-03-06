"use client";

import { useState } from "react";

interface LipShadeOverviewSectionProps {
  dict: any;
  locale: string;
  whatItIs?: {
    title?: string;
    content: string;
  };
  whyItMatters?: {
    title?: string;
    content: string;
  };
  title?: string;
  videoSrc?: string;
}

export default function LipShadeOverviewSection({
  dict,
  locale,
  whatItIs,
  whyItMatters,
  title,
  videoSrc,
}: LipShadeOverviewSectionProps) {
  const [activeTab, setActiveTab] = useState<"whatItIs" | "whyItMatters">(
    "whatItIs",
  );
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const isRTL = locale === "ar";

  const tabData = {
    whatItIs: {
      title:
        whatItIs?.title ||
        dict.lipShadeVTO?.tabs?.whatItIs?.title ||
        "What Is It?",
      content:
        whatItIs?.content ||
        dict.lipShadeVTO?.tabs?.whatItIs?.content ||
        "A smart beauty tool that uses AI and AR to virtually apply lipstick shades in real-time, allowing users to try on different colors and finishes with ultra-realistic results. It detects lip contours and applies virtual lipstick with natural texture and shine effects.",
    },
    whyItMatters: {
      title:
        whyItMatters?.title ||
        dict.lipShadeVTO?.tabs?.whyItMatters?.title ||
        "Why It Matters?",
      content:
        whyItMatters?.content ||
        dict.lipShadeVTO?.tabs?.whyItMatters?.content ||
        "Choosing the right lipstick shade can be challenging without trying it on. With virtual try-on, users can experiment with different colors and finishes, reducing returns and increasing purchase confidence.",
    },
  };

  return (
    <>
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
      <section className="bg-nova-dark px-4 py-10 sm:py-16 sm:px-6 lg:px-20">
        <div className="mx-auto max-w-7xl">
          {/* Hero Section */}
          <div className="sm:mb-12 text-center">
            <h1 className="font-oxanium sm:mb-6 text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
              {title ||
                dict.lipShadeVTO?.hero?.title ||
                "Overview Of The Lip Shade VTO"}
            </h1>
            {dict.lipShadeVTO?.hero?.description && (
              <p className="text-nova-gray-light font-montserrat mx-auto max-w-4xl text-lg sm:text-xl">
                {dict.lipShadeVTO?.hero?.description}
              </p>
            )}
          </div>

          {/* Placeholder Image/Video Area */}
          <div className="mb-12">
            <div className="flex min-h-[300px] w-full items-center justify-center">
              {!videoError ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-auto w-full object-cover"
                  onLoadedData={() => setVideoLoaded(true)}
                  onError={() => setVideoError(true)}
                >
                  <source
                    src={videoSrc || "/videos/lipshade-vto.mp4"}
                    type="video/mp4"
                  />
                </video>
              ) : (
                <div className="flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 py-20">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                      <svg
                        className="h-8 w-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <p className="font-montserrat text-sm text-white/60">
                      {isRTL
                        ? "مساحة للفيديو أو الصورة"
                        : "Video/Image Placeholder"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mx-auto">
            {/* Tab Navigation */}
            <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                onClick={() => setActiveTab("whatItIs")}
                className={`font-oxanium relative flex h-[64px] w-full items-center justify-center overflow-hidden rounded-[24px] p-4 text-xl font-semibold transition-all duration-300 sm:w-[320px] sm:text-2xl ${
                  activeTab === "whatItIs"
                    ? "border border-white bg-gradient-to-r from-green-500/40 to-cyan-400/40"
                    : "border border-white/20 bg-transparent text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {activeTab === "whatItIs" ? (
                  <span className="w-full bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                    {tabData.whatItIs.title}
                  </span>
                ) : (
                  <span>{tabData.whatItIs.title}</span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("whyItMatters")}
                className={`font-oxanium relative flex h-[64px] w-full items-center justify-center overflow-hidden rounded-[24px] p-4 text-xl font-semibold transition-all duration-300 sm:w-[310px] sm:text-2xl ${
                  activeTab === "whyItMatters"
                    ? "border border-white bg-gradient-to-r from-green-500/40 to-cyan-400/40"
                    : "border border-white/20 bg-transparent text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {activeTab === "whyItMatters" ? (
                  <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                    {tabData.whyItMatters.title}
                  </span>
                ) : (
                  <span>{tabData.whyItMatters.title}</span>
                )}
              </button>
            </div>

            {/* Tab Content */}
            <div
              className={`font-montserrat relative min-h-[120px] text-start text-base leading-relaxed text-[#E6E6E6B2] sm:text-xl`}
            >
              <div key={activeTab} className="animate-fade-in text-center">
                {activeTab === "whatItIs" && <p>{tabData.whatItIs.content}</p>}
                {activeTab === "whyItMatters" && (
                  <p>{tabData.whyItMatters.content}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
