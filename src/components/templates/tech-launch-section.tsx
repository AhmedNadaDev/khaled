import React, { useEffect, useState } from "react";

import AnimatedLogo from "../AnimatedLogo";
import GradientButton from "../button/gradient-button";
import IntegrationLogos from "../IntegrationLogos";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";

interface StarData {
  id: number;
  animationClass: string;
  left: string;
  top: string;
  animationDuration: string;
  animationDelay: string;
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
  customBg?: string;
  title?: string;
  subtitle?: string;
  button?: React.ReactNode;
  bgColor?: string;
  accentColor?: string;
  withStars?: boolean;
}

export default function TechLaunchSection({
  dict,
  locale,
  customBg,
  title,
  subtitle,
  button,
  accentColor,
  withStars = true,
}: TechLaunchSectionProps) {
  const isRTL = locale === "ar";
  const isMobile = useIsMobile();
  const bgColor = customBg || "#0C111D";
  const activeColor = accentColor || "#4AA0F7";

  const displayTitleString = title || dict.techLaunchSection.title;
  const displaySubtitle = subtitle || dict.techLaunchSection.description;


  // Generate stars only on client to avoid hydration mismatch
  const [stars, setStars] = useState<StarData[]>([]);

  useEffect(() => {
    const generatedStars = [...Array(40)].map((_, i) => {
      // Randomly assign one of the 3 float patterns
      const animationClass =
        i % 3 === 0
          ? "animate-float-1"
          : i % 3 === 1
            ? "animate-float-2"
            : "animate-float-3";

      return {
        id: i,
        animationClass,
        // Safe Zone: Position between 5% and 95% so movement doesn't clip off-screen
        left: `${5 + Math.random() * 90}%`,
        top: `${5 + Math.random() * 90}%`,
        animationDuration: `${1.5 + Math.random() * 3}s`,
        animationDelay: `${Math.random() * 2}s`,
      };
    });
    setStars(generatedStars);
  }, []);

  return (
    <>
      <style jsx>{`
        /* Pattern 1: Slow float Up-Right */
        @keyframes float-1 {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, -20px);
          }
          100% {
            transform: translate(0, 0);
          }
        }
        /* Pattern 2: Slow float Down-Left */
        @keyframes float-2 {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-15px, 25px);
          }
          100% {
            transform: translate(0, 0);
          }
        }
        /* Pattern 3: Slow float Horizontal */
        @keyframes float-3 {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(25px, 0);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        .animate-float-1 {
          animation: float-1 ease-in-out infinite;
        }
        .animate-float-2 {
          animation: float-2 ease-in-out infinite;
        }
        .animate-float-3 {
          animation: float-3 ease-in-out infinite;
        }
      `}</style>

      <div
        className={`relative overflow-hidden`}
        style={{ backgroundColor: bgColor }}
      >
        {/* Background with stars */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: bgColor }}
          ></div>

          <div className="absolute inset-0 overflow-hidden">
            {withStars &&
              stars.map((star) => (
                <div
                  key={star.id}
                  className={`absolute h-1 w-1 rounded-full bg-white opacity-90 ${star.animationClass}`}
                  style={{
                    left: star.left,
                    top: star.top,
                    animationDuration: star.animationDuration,
                    animationDelay: star.animationDelay,
                  }}
                />
              ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="boxed-section relative z-10 flex items-center justify-center pt-5 pb-4 sm:pt-4">
          <div className="w-full">
            {/* Border Container */}
            <div
              style={{ borderColor: activeColor }}
              className={`relative w-full justify-self-center rounded-4xl border-2 bg-transparent p-0`}
            >
              <div className="rounded-xl bg-transparent py-2">
                {/* Hero Section */}
                <div className="flex flex-col items-center justify-between gap-8 px-8 sm:gap-10 md:gap-12 lg:flex-row">
                  {/* Left Side - Graphic */}
                  <div className="mx-auto flex-shrink-0">
                    <div className="relative h-60 w-60 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative flex min-h-[180px] min-w-[171px] items-center md:min-h-[275px] md:min-w-[289px]">
                          <AnimatedLogo />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Content */}
                  <div className={`max-w-2xl flex-1 pb-8 text-start sm:pb-0`}>
                    <h1 className="font-oxanium mb-4 text-center text-[20px] leading-tight font-semibold text-white sm:mb-6 md:text-start lg:text-4xl">
                      {/* <h1 className="font-oxanium text-left text-[14px]  leading-[20px] tracking-[0] font-medium text-white mb-4  sm:mb-6  sm:text-lg    md:text-xl lg:text-4xl"> */}
                      {displayTitleString

                        .split("Launch")
                        .map((part, index, array) => (
                          <React.Fragment key={index}>
                            {part}
                            {index < array.length - 1 && (
                              <span style={{ color: activeColor }}>Launch</span>
                            )}
                          </React.Fragment>
                        ))}{" "}
                      {!title && (
                        <span className="text-white">
                          {dict.techLaunchSection.titleHighlight}
                        </span>
                      )}
                    </h1>

                    <p className="mb-6 text-center text-sm leading-relaxed text-white sm:mb-8 sm:text-start sm:text-base md:text-lg md:text-gray-300">
                      {displaySubtitle}
                    </p>

                    {/* Platform SDKs */}
                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-center sm:gap-4">
                      <div className="w-full space-y-4 sm:w-auto">
                        {/* Web Platforms SDKs */}
                        <div className="flex items-center justify-start gap-4">
                          <div
                            className={`bg-[radial-gradient(circle_at_center,rgba(255, 62, 231,0.25)_0%,transparent_70%)] flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/10 bg-slate-900/50 sm:rounded-2xl`}
                          >
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="drop-shadow-[0_0_6px_rgba(255, 62, 231,0.5)]"
                            >
                              <ellipse
                                cx="12"
                                cy="12"
                                rx="4"
                                ry="9"
                                stroke={activeColor}
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M20.5 9H3.5"
                                stroke={activeColor}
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
                                stroke={activeColor}
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M20.5 15H3.5"
                                stroke={activeColor}
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <div className="max-w-[calc(100%-64px)]">
                            <h3 className="text-start text-base font-semibold text-white sm:text-lg">
                              {isRTL ? (
                                <>
                                  إضافات وأدوات{" "}
                                  <span style={{ color: activeColor }}>
                                    (SDKs) لمنصات الويب
                                  </span>
                                </>
                              ) : (
                                <>
                                  Web Platforms{" "}
                                  <span style={{ color: activeColor }}>
                                    Plugins
                                  </span>{" "}
                                  and{" "}
                                  <span style={{ color: activeColor }}>
                                    SDKs
                                  </span>
                                </>
                              )}
                            </h3>
                          </div>
                        </div>
                        {/* Mobile Platforms SDKs */}
                        <div className="flex flex-col justify-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-4">
                            <div className="bg-[radial-gradient(circle_at_center,rgba(255, 62, 231,0.25)_0%,transparent_70%)] flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/10 bg-slate-900/50 sm:rounded-2xl">
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="drop-shadow-[0_0_6px_rgba(255, 62, 231,0.5)]"
                              >
                                <path
                                  d="M9.49898 2.99634V4.79709C9.47401 5.10014 9.69661 5.36725 9.99919 5.39734H14.0009C14.3034 5.36725 14.526 5.10014 14.5011 4.79709V2.99634"
                                  stroke={activeColor}
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M9.99915 18.0026H14.0008"
                                  stroke={activeColor}
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M16.0017 21.0038H7.99833C6.8933 21.0038 5.9975 20.108 5.9975 19.003V4.99717C5.9975 3.89214 6.8933 2.99634 7.99833 2.99634H16.0017C17.1067 2.99634 18.0025 3.89214 18.0025 4.99717V19.003C18.0025 20.108 17.1067 21.0038 16.0017 21.0038Z"
                                  stroke={activeColor}
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                            <div className="max-w-[calc(100%-64px)]">
                              <h3 className="text-start text-base font-semibold text-white sm:text-lg">
                                {isRTL ? (
                                  <>
                                    أدوات تطوير{" "}
                                    <span style={{ color: activeColor }}>
                                      (SDKs) لمنصات الجوال
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    Mobile Platforms{" "}
                                    <span style={{ color: activeColor }}>
                                      SDKs
                                    </span>
                                  </>
                                )}
                              </h3>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Contact Us Button */}
                      {button ? (
                        button
                      ) : (
                        <Link href="/contact" className="w-full sm:w-auto">
                          <>
                            <GradientButton variant="gradient2" className="hidden sm:block">
                              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                            </GradientButton>
                            <GradientButton variant="gradient2" className="sm:hidden" fullWidth={true}>
                              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                            </GradientButton>
                          </>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <IntegrationLogos />
          </div>
        </div>
      </div>
    </>
  );
}
