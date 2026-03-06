"use client";

import React, { useEffect, useState } from "react";

interface StarData {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
}

interface TechOverviewProps {
  techName: string;
  whatIsText: string;
  whyMattersText: string;
  imageUrl?: string;
  dict: any;
  locale: string;
}

export default function TechOverview({
  techName,
  whatIsText,
  whyMattersText,
  imageUrl,
  dict,
  locale,
}: TechOverviewProps) {
  const isRTL = locale === 'ar';
  const [stars, setStars] = useState<StarData[]>([]);

  useEffect(() => {
    const generatedStars = [...Array(30)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className={`relative min-h-screen overflow-hidden bg-[#0C111D]`}>
      {/* Background with stars */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0C111D]"></div>
        <div className="absolute inset-0 opacity-30">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute h-1 w-1 animate-pulse rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.animationDelay,
                animationDuration: star.animationDuration,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-8 sm:py-12 md:py-16 lg:px-20 lg:py-24">
        <div className="w-full max-w-7xl">
          {/* Header */}
          <div className="mb-8 text-center sm:mb-12 md:mb-16">
            <h1 className="mb-4 text-2xl leading-tight font-bold text-white sm:mb-6 sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl">
              {dict.techOverview.title.replace('{techName}', techName)}
            </h1>
          </div>

          {/* Content Grid */}
          <div className="grid gap-6 sm:gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column */}
            <div className="space-y-6 text-center sm:space-y-8 md:space-y-12 lg:text-start">
              {/* What is Technology Section */}
              <div>
                <h2 className="mb-3 text-xl font-bold text-white sm:mb-4 sm:text-2xl md:mb-6 md:text-3xl lg:text-4xl">
                  {dict.techOverview.whatIsTechnology}
                </h2>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg lg:text-xl">
                  {whatIsText}
                </p>
              </div>

              {/* Image Placeholder - Bottom Left */}
              <div className="relative">
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-gray-800">
                  <img
                    src={
                      imageUrl ||
                      "https://api.builder.io/api/v1/image/assets/TEMP/placeholder?width=600&height=400"
                    }
                    alt={`${techName} Technology Demo`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 text-center sm:space-y-8 md:space-y-12 lg:text-start">
              {/* Image Placeholder - Top Right */}
              <div className="relative">
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-gray-800">
                  <img
                    src={
                      imageUrl ||
                      "https://api.builder.io/api/v1/image/assets/TEMP/placeholder?width=600&height=400"
                    }
                    alt={`${techName} Technology Preview`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Why does it matter Section */}
              <div>
                <h2 className="mb-3 text-xl font-bold text-white sm:mb-4 sm:text-2xl md:mb-6 md:text-3xl lg:text-4xl">
                  {dict.techOverview.whyDoesItMatter}
                </h2>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg lg:text-xl">
                  {whyMattersText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
