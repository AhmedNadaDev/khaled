import React, { useEffect, useState } from "react";

import AnimatedLogo from "../AnimatedLogo";
import GradientButton from "../button/gradient-button";
import IntegrationLogos from "../IntegrationLogos";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";

interface StarData {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
}

interface TechLaunchSectionProps {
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

export default function TechLaunchSection({
  dict,
  locale,
}: TechLaunchSectionProps) {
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
        <div className="w-full">
          {/* Border Container */}
          <div className="relative rounded-2xl border border-[#C2406B] bg-transparent p-0">
            <div className="rounded-xl bg-transparent p-0">
              {/* Hero Section */}
              <div className="boxed-section flex flex-col items-center justify-between gap-8 sm:gap-10 md:gap-12 lg:flex-row">
                {/* Left Side - Graphic */}
                <div className="flex-shrink-0">
                  <div className="relative h-60 w-60 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96">
                    {/* Logo Graphic with AnimatedLogo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-80 lg:w-80">
                        <AnimatedLogo />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className={`flex-1 pb-8 text-left sm:pb-0`}>
                  <h1 className="mb-4 text-left text-lg leading-tight font-bold whitespace-nowrap text-white sm:mb-6 sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
                    Are you ready to{" "}
                    <span className="text-[#C2406B]">launch</span> AR Space
                    Gate?
                  </h1>
                  <p className="mb-6 max-w-3xl text-left text-sm leading-relaxed text-gray-300 sm:mb-8 sm:text-base md:text-lg lg:text-xl">
                    {dict.techLaunchSection.description}
                  </p>

                  {/* Platform SDKs */}
                  <div className="flex max-w-3xl items-center justify-between gap-4">
                    <div className="space-y-4">
                      {/* Web Platforms SDKs */}
                      <div className="flex items-center justify-start gap-3 sm:gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/50 bg-[radial-gradient(circle_at_center,rgba(194,64,107,0.25)_0%,transparent_70%)] sm:h-14 sm:w-14">
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="drop-shadow-[0_0_6px_rgba(194,64,107,0.5)]"
                          >
                            <ellipse
                              cx="12"
                              cy="12"
                              rx="4"
                              ry="9"
                              stroke="#C2406B"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M20.5 9H3.5"
                              stroke="#C2406B"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect
                              x="3"
                              y="3"
                              width="18"
                              height="18"
                              rx="8"
                              stroke="#C2406B"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M20.5 15H3.5"
                              stroke="#C2406B"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white sm:text-lg">
                            {dict.techLaunchSection.webPlatforms}{" "}
                            <span className="text-[#C2406B]">Plugins</span> and{" "}
                            <span className="text-[#C2406B]">SDKs</span>
                          </h3>
                        </div>
                      </div>

                      {/* Mobile Platforms SDKs */}
                      <div className="flex flex-col justify-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/50 bg-[radial-gradient(circle_at_center,rgba(194,64,107,0.25)_0%,transparent_70%)] sm:h-14 sm:w-14">
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="drop-shadow-[0_0_6px_rgba(194,64,107,0.5)]"
                            >
                              <path
                                d="M9.49898 2.99634V4.79709C9.47401 5.10014 9.69661 5.36725 9.99919 5.39734H14.0009C14.3034 5.36725 14.526 5.10014 14.5011 4.79709V2.99634"
                                stroke="#C2406B"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M9.99915 18.0026H14.0008"
                                stroke="#C2406B"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M16.0017 21.0038H7.99833C6.8933 21.0038 5.9975 20.108 5.9975 19.003V4.99717C5.9975 3.89214 6.8933 2.99634 7.99833 2.99634H16.0017C17.1067 2.99634 18.0025 3.89214 18.0025 4.99717V19.003C18.0025 20.108 17.1067 21.0038 16.0017 21.0038Z"
                                stroke="#C2406B"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-white sm:text-lg">
                              {dict.techLaunchSection.mobilePlatforms}{" "}
                              <span className="text-[#C2406B]">SDKs</span>
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Contact Us Button */}
                    <div className="flex justify-center sm:justify-end">
                      <Link href="/contact">
                        <GradientButton
                          variant="gradient2"
                          className="text-sm font-bold sm:text-base"
                        >
                          {dict.techLaunchSection.contactUsButton ||
                            "Contact Us"}
                        </GradientButton>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Integration Logos */}
          <IntegrationLogos />
        </div>
      </div>
    </div>
  );
}
