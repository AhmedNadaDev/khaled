"use client";

import type { Locale } from "@/i18n-config";
import { useState } from "react";

interface OverviewProps {
  title: string;
  what: string;
  why: string;
  video?: string;
  locale: Locale;
}

// NOTE: Removed 'async', removed 'params' object wrapper
export default function Overview3DViewTech({
  title,
  what,
  why,
  video,
  locale,
}: OverviewProps) {
  // typed state to ensure it only accepts valid keys
  const [activeTab, setActiveTab] = useState<"what" | "why">("what");
  const isRTL = locale === "ar";

  return (
    <>
      <div className="boxed-section mx-auto mb-20 max-w-[1200px] space-y-12 pt-8">
        <div className="flex flex-col items-center space-y-8 text-center">
          <div className="flex flex-col items-center justify-center">
            <h2 className="font-oxanium text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              {title}
            </h2>
          </div>
          <div className="w-full overflow-hidden rounded-xl md:h-[500px] lg:h-[600px]">
            {video && (
              <video
                className="inset-0 h-full w-full justify-self-center object-cover"
                src={video}
                autoPlay
                loop
                muted
                playsInline
              />
            )}
          </div>
          <div className="space-y-4 text-center text-lg font-medium text-white sm:leading-8 lg:text-xl">
            <div className="flex justify-center space-x-4">
              {/* WHAT TAB BUTTON */}
              <button
                className={`font-oxanium relative overflow-hidden rounded-[24px] px-6 py-3 text-2xl font-semibold transition-all duration-300 ${
                  activeTab === "what"
                    ? "border border-white bg-gradient-to-r from-green-500/40 to-cyan-400/40"
                    : "border border-white/20 bg-transparent text-white/70 hover:bg-white/5 hover:text-white"
                }`}
                onClick={() => setActiveTab("what")}
              >
                {isRTL ? "ما هي هذه التقنية؟" : "What is this technology?"}
              </button>

              {/* WHY TAB BUTTON */}
              <button
                className={`font-oxanium relative overflow-hidden rounded-[24px] px-6 py-3 text-2xl font-semibold transition-all duration-300 ${
                  activeTab === "why"
                    ? "border border-white bg-gradient-to-r from-green-500/40 to-cyan-400/40"
                    : "border border-white/20 bg-transparent text-white/70 hover:bg-white/5 hover:text-white"
                }`}
                onClick={() => setActiveTab("why")}
              >
                {isRTL ? "لماذا هذا مهم؟" : "Why Does it matter?"}
              </button>
            </div>

            <div
              className="mx-auto max-w-4xl font-[500]"
              style={{ color: "rgba(230, 230, 230, 0.7)" }}
            >
              {activeTab === "what" ? what : why}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
