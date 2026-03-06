"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";

interface StarData {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
}

interface SpaceVisualizationTechLaunchSectionProps {
  dict: {
    techLaunchSection: {
      title: string;
      titleHighlight: string;
      subtitle: string;
      description: string;
      webPlatforms: string;
      mobilePlatforms: string;
      sdkText: string;
      contactUsButton: string;
      launchGates: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchHubs: {
        title: string;
        description: string;
        buttonText: string;
      };
      launchTechnologies: {
        title: string;
        description: string;
        buttonText: string;
      };
      supportedPlatforms: string;
      bestOffer: string;
    };
  };
  locale: string;
}

export default function SpaceVisualizationTechLaunchSection({
  dict,
  locale,
}: SpaceVisualizationTechLaunchSectionProps) {
  const isRTL = locale === "ar";
  const isMobile = useIsMobile();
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
    <div className={`relative min-h-screen overflow-hidden bg-black`}>
      {/* Background with stars */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black"></div>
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
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-8 lg:px-20">
        <div className="w-full max-w-7xl">
          {/* Border Container */}
          <div className="relative rounded-2xl border-2 border-red-400/50 bg-transparent p-0">
            <div className="rounded-xl bg-transparent p-0">
              {/* Hero Section */}
              <div className="flex flex-col items-center justify-between gap-8 px-8 sm:gap-10 sm:px-12 md:gap-12 lg:flex-row lg:px-16">
                {/* Left Side - Graphic */}
                <div className="flex-shrink-0">
                  <div className="relative h-60 w-60 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96">
                    {/* Logo Graphic */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-80 lg:w-80">
                        <div
                          className="h-full w-full"
                          style={{
                            background:
                              "linear-gradient(90deg, #ffffff 0%, #dc2626 50%, #991b1b 100%)",
                            WebkitMask:
                              "url(/images/logo.png) no-repeat center/contain",
                            mask: "url(/images/logo.png) no-repeat center/contain",
                            WebkitMaskSize: "contain",
                            maskSize: "contain",
                            transform: isRTL ? "scaleX(-1)" : "scaleX(1)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className={`max-w-2xl flex-1 pb-8 text-left sm:pb-0`}>
                  <h1 className="mb-4 text-left text-lg leading-tight font-bold text-white sm:mb-6 sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
                    {dict.techLaunchSection.title}{" "}
                    <span className="text-red-400">
                      {dict.techLaunchSection.titleHighlight}
                    </span>{" "}
                    {dict.techLaunchSection.subtitle}
                  </h1>
                  <p className="mb-6 text-left text-sm leading-relaxed text-gray-300 sm:mb-8 sm:text-base md:text-lg lg:text-xl">
                    {dict.techLaunchSection.description}
                  </p>

                  {/* Platform SDKs */}
                  <div className="flex flex-col gap-4">
                    {/* Web Platforms SDKs */}
                    <div className="flex items-center justify-start gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white sm:h-12 sm:w-12">
                        <svg
                          className="h-5 w-5 text-red-500 sm:h-6 sm:w-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white sm:text-lg">
                          {dict.techLaunchSection.webPlatforms}{" "}
                          <span className="text-red-400">Plugin</span>
                        </h3>
                      </div>
                    </div>

                    {/* Mobile Platforms SDKs */}
                    <div className="flex flex-col justify-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white sm:h-12 sm:w-12">
                          <svg
                            className="h-5 w-5 text-red-500 sm:h-6 sm:w-6"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white sm:text-lg">
                            {dict.techLaunchSection.mobilePlatforms}{" "}
                            <span className="text-red-400">SDKs</span>
                          </h3>
                        </div>
                      </div>

                      {/* Contact Us Button */}
                      <div className="flex justify-center sm:justify-end">
                        <Link href="/contact">
                          <button className="font-montserrat relative overflow-hidden rounded-full border-2 border-red-400/50 bg-black px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:px-6 sm:py-3 sm:text-base">
                            {dict.techLaunchSection.contactUsButton ||
                              "Contact Us"}
                            <div className="absolute right-2 bottom-0 h-2 w-16 bg-red-500 blur-md sm:right-4 sm:h-3 sm:w-20"></div>
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Integration Logos */}
          <div className="text-center">
            <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-12 md:gap-16">
              {/* OpenCart */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="/images/footer/open.png"
                  alt="OpenCart"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              {/* Magento */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="/images/footer/magento.png"
                  alt="Magento"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              {/* Shopify */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="/images/footer/shopify.png"
                  alt="Shopify"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              {/* WooCommerce */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="/images/footer/wooo.png"
                  alt="WooCommerce"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              {/* Android */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="/images/footer/android.png"
                  alt="Android"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>

              {/* Apple */}
              <div className="transition-opacity hover:opacity-100">
                <img
                  src="/images/footer/apple.png"
                  alt="Apple"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
