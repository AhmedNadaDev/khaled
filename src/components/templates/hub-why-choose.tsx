"use client";

import { useState, useEffect } from "react";
import BackgroundVideoContainer from "../container/background-video";

interface HubWhyChooseProps {
  dict?: {
    hubWhyChoose?: {
      title: string;
      cards: Array<{
        id: number;
        title: string;
        description: string;
        gradient: string;
        border: string;
        bg: string;
        glow: string;
      }>;
    };
  };
  locale?: string;
}

export default function HubWhyChoose({ dict, locale }: HubWhyChooseProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const isRTL = locale === 'ar';

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Why Choose The Makeup Hub?",
    cards: [
      {
        id: 1,
        title: "Fast Integration",
        description: "SDK-ready for quick deployment",
        gradient: "from-blue-500/20 to-cyan-500/20",
        border: "border-blue-400/40",
        bg  : "from-nova-glass via-blue-900/20 to-blue-800/10",
        glow: "bg-nova-blue",
      },
      {
        id: 2,
        title: "All-in-One Suite",
        description: "Lips, eyes, and face in one seamless tool",
        gradient: "from-blue-500/20 to-cyan-500/20",
        border: "border-blue-400/40",
        bg: "from-nova-glass via-blue-900/20 to-blue-800/10",
        glow: "bg-nova-blue",
      },
      {
        id: 3,
        title: "Advanced AI Technology",
        description: "Powered by cutting-edge machine learning algorithms",
        gradient: "from-blue-500/20 to-cyan-500/20",
        border: "border-blue-400/40",
        bg: "from-nova-glass via-blue-900/20 to-blue-800/10",
        glow: "bg-nova-blue",
      },
      {
        id: 4,
        title: "Real-time Performance",
        description: "Instant results with smooth 60fps rendering",
        gradient: "from-blue-500/20 to-cyan-500/20",
        border: "border-blue-400/40",
        bg: "from-nova-glass via-blue-900/20 to-blue-800/10",
        glow: "bg-nova-blue",
      },
      {
        id: 5,
        title: "Cross-Platform Support",
        description: "Works seamlessly on web, mobile, and desktop",
        gradient: "from-blue-500/20 to-cyan-500/20",
        border: "border-blue-400/40",
        bg: "from-nova-glass via-blue-900/20 to-blue-800/10",
        glow: "bg-nova-blue",
      },
    ]
  };

  const data = dict?.hubWhyChoose || fallbackData;
  const cards = data.cards;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCardIndex((prev) => (prev + 1) % cards.length);
    }, 3000); // Ganti card setiap 3 detik

    return () => clearInterval(interval);
  }, [cards.length]);

  return (
    <BackgroundVideoContainer
      src="/videos/why-choose-bg.mp4"
      webmSrc="/videos/why-choose-bg.webm"
    >
      {/* Why Choose Section */}
      <section className={`relative min-h-screen overflow-hidden px-4 py-12 sm:px-6 lg:px-24 lg:py-20`}>
        <div className="from-nova-dark via-nova-dark/50 to-nova-dark absolute inset-0 bg-gradient-to-b"></div>
        <div className="from-nova-dark absolute top-0 left-0 h-16 sm:h-32 w-full bg-gradient-to-b to-transparent"></div>
        <div className="from-nova-dark absolute bottom-0 left-0 h-16 sm:h-32 w-full bg-gradient-to-t to-transparent"></div>

        <div className="relative mx-auto max-w-7xl space-y-8 sm:space-y-12 lg:space-y-16 text-center">
          <h2 className="font-oxanium text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-6xl">
            {data.title}
          </h2>

          <div className="relative flex items-center justify-center">
            <div className="relative h-[400px] sm:h-[500px] w-full max-w-3xl">
              {/* Animated Card Stack */}
              {cards.map((card, index) => {
                const position = index - currentCardIndex;
                const isActive = position === 0;
                const isNext = position === 1;
                const isPrevious = position === -1;
                const isHidden = Math.abs(position) > 1;

                if (isHidden) return null;

                let cardClass =
                  "absolute left-1/2 transform -translate-x-1/2 transition-all duration-1000 ease-in-out";
                let cardStyle = {};
                let zIndex = 0;
                let opacity = 0;
                let scale = 1;
                let translateY = 0;

                if (isActive) {
                  // Card aktif - di tengah, besar, penuh opacity
                  cardClass += " z-40 w-[280px] sm:w-[400px] lg:w-[500px]";
                  zIndex = 40;
                  opacity = 1;
                  scale = 1;
                  translateY = -80; // ke atas
                } else if (isNext) {
                  // Card berikutnya - di bawah, lebih kecil
                  cardClass += " z-30 w-[260px] sm:w-[360px] lg:w-[450px]";
                  zIndex = 30;
                  opacity = 0.8;
                  scale = 0.9;
                  translateY = 10; // di bawah
                } else if (isPrevious) {
                  // Card sebelumnya - di atas, lebih kecil
                  cardClass += " z-20 w-[260px] sm:w-[360px] lg:w-[450px]";
                  zIndex = 20;
                  opacity = 0.6;
                  scale = 0.9;
                  translateY = -60; // di atas
                }

                cardStyle = {
                  zIndex,
                  opacity,
                  transform: `translateX(10%) translateY(${translateY}px) scale(${scale})`,
                  left: "45%",
                  top: "50%",
                };

                return (
                  <div key={card.id} className={cardClass} style={cardStyle}>
                    <div className="relative">
                      {isActive && (
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${card.gradient} rounded-xl blur-xl`}
                        ></div>
                      )}
                      <div
                        className={`glass-effect relative rounded-xl ${isActive ? "p-4 sm:p-6 lg:p-8" : "p-3 sm:p-4 lg:p-6"} border-2 ${isActive ? card.border : "border-nova-border"} bg-gradient-to-br ${isActive ? card.bg : "bg-nova-glass"} backdrop-blur-xl`}
                      >
                        <h3
                          className={`${isActive ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl lg:text-2xl"} font-oxanium font-bold ${isActive ? "mb-2 sm:mb-3 lg:mb-4" : "mb-2 sm:mb-3"} text-white`}
                        >
                          {card.title}
                        </h3>
                        <p
                          className={`text-nova-text-light font-montserrat ${isActive ? "mb-4 sm:mb-5 lg:mb-6 text-base sm:text-lg lg:text-xl" : "text-sm sm:text-base lg:text-lg"}`}
                        >
                          {card.description}
                        </p>
                        {isActive && (
                          <div
                            className={`h-3 w-full ${card.glow} nova-glow rounded-full`}
                          ></div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </BackgroundVideoContainer>
  );
}
