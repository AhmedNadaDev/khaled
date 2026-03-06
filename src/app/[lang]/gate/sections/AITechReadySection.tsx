"use client";

import React, { useEffect, useState } from "react";
import { Globe, Smartphone } from "lucide-react";
import GradientButton from "@/components/button/gradient-button";

interface StarData {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
}

interface AITechReadySectionProps {
  dict?: {
    aiTech?: {
      ready?: {
        title?: string;
        description?: string;
        webPlatforms?: string;
        mobilePlatforms?: string;
      };
    };
  };
  locale?: string;
}

export default function AITechReadySection({
  dict,
  locale,
}: AITechReadySectionProps) {
  const isRTL = locale === 'ar';
  const [stars, setStars] = useState<StarData[]>([]);

  useEffect(() => {
    const generatedStars = [...Array(50)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div
      className={`relative min-h-screen overflow-hidden !bg-black`}
    >
      {/* Background with stars */}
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

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center boxed-section py-8">
        <div className="w-full max-w-7xl">
          {/* Border Container */}
          <div className="relative rounded-2xl border border-[#1DE4D0] bg-transparent p-0">
            <div className="rounded-xl bg-transparent p-0">
              {/* Hero Section */}
              <div className="flex flex-col items-center justify-between gap-8 px-8 sm:gap-10 sm:px-12 md:gap-12 lg:flex-row lg:px-16">
                {/* Left Side - Logo Graphic */}
                <div className="flex-shrink-0">
                  <div className="relative h-60 w-60 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96">
                    {/* Logo Graphic */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-80 lg:w-80">
                        <div
                          className="h-full w-full"
                          style={{
                            background:
                              "linear-gradient(90deg, #ffffff 0%, #14B8A6 50%, #0d9488 100%)",
                            WebkitMask:
                              "url(/images/logo.png) no-repeat center/contain",
                            mask: "url(/images/logo.png) no-repeat center/contain",
                            WebkitMaskSize: "contain",
                            maskSize: "contain",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className={`max-w-2xl flex-1 pb-8 text-left sm:pb-0`}>
                  <h1 className="mb-4 text-left text-sm leading-tight font-semibold whitespace-nowrap text-white sm:mb-6 sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">
                    {(dict?.aiTech?.ready?.title || "Are You Ready To Launch AI Tech Gate?")
                      .split(" ")
                      .map((word, index, arr) => (
                        <span key={index}>
                          {word === "Launch" ? (
                            <span className="text-cyan-400">{word}</span>
                          ) : (
                            word
                          )}
                          {index < arr.length - 1 ? " " : ""}
                        </span>
                      ))}
                  </h1>
                  <p className="mb-6 text-left text-sm leading-relaxed text-gray-300 sm:mb-8 sm:text-base md:text-lg lg:text-xl">
                    {dict?.aiTech?.ready?.description ?? 
                      "SDKs and Plugins for Smooth Integration in Websites & Mobile Applications are designed to connect effortlessly. Whether you're running an online store or a mobile app, we've got you covered."}
                  </p>

                  {/* Platform SDKs */}
                  <div className="flex flex-col gap-4">
                    {/* Web Platforms */}
                    <div className="flex items-center justify-start gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white sm:h-12 sm:w-12">
                        <Globe className="h-5 w-5 text-cyan-500 sm:h-6 sm:w-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white sm:text-lg">
                          {dict?.aiTech?.ready?.webPlatforms ?? "Web Platforms"}{" "}
                          <span className="text-cyan-400">SDKs</span>
                        </h3>
                      </div>
                    </div>

                    {/* Mobile Platforms */}
                    <div className="flex flex-col justify-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white sm:h-12 sm:w-12">
                          <Smartphone className="h-5 w-5 text-cyan-500 sm:h-6 sm:w-6" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white sm:text-lg">
                            {dict?.aiTech?.ready?.mobilePlatforms ?? "Mobile Platforms"}{" "}
                            <span className="text-cyan-400">SDKs</span>
                          </h3>
                        </div>
                      </div>

                      {/* Contact Us Button */}
                      <div className="flex justify-center sm:justify-end">
                        <GradientButton
                          className="relative overflow-hidden rounded-lg px-6 py-2.5 font-semibold text-white transition-all duration-300 hover:scale-105 sm:px-8 sm:py-3"
                        >
                          <span className="relative z-10">Contact Us</span>
                        </GradientButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supported Platforms - Integration Logos */}
          <div className="mt-16 text-center">
            <h3 className="mb-8 text-xl font-bold text-white sm:text-2xl">
              Supported Platforms
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-12 md:gap-16">
              {/* E-commerce Platforms */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/fa46a05613955e9506e96ba086b0b64420509dd1?width=600"
                  alt="OpenCart"
                  className="h-20 w-20 object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              <div className="transition-opacity hover:opacity-100">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/c9178345148fdb7964e0e210efa58b06bbb87c71?width=600"
                  alt="Magento"
                  className="h-20 w-20 object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              <div className="transition-opacity hover:opacity-100">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/530d6d839a6bcd646da7046d1beb90fa8b96bdd7?width=600"
                  alt="Shopify"
                  className="h-20 w-20 object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              <div className="transition-opacity hover:opacity-100">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/5d8cb8f25bcd43b1c716961c2e6919e0a6685db1?width=600"
                  alt="WooCommerce"
                  className="h-20 w-20 object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              {/* Mobile Platforms */}
              <div className="flex h-20 w-20 items-center justify-center rounded bg-green-500 transition-opacity hover:opacity-100 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36">
                <svg
                  className="h-10 w-10 text-white sm:h-12 sm:w-12 md:h-16 md:w-16 lg:h-20 lg:w-20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0559L4.841 5.4037a.416.416 0 00-.5676-.1521.416.416 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-8.4396" />
                </svg>
              </div>

              <div className="flex h-20 w-20 items-center justify-center rounded bg-gray-600 transition-opacity hover:opacity-100 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36">
                <svg
                  className="h-10 w-10 text-white sm:h-12 sm:w-12 md:h-16 md:w-16 lg:h-20 lg:w-20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
