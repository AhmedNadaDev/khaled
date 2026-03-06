"use client";

import { useEffect, useState } from "react";

import GradientButton from "@/components/button/gradient-button";
import Link from "next/link";
import Tag from "@/components/Tag";

interface HeroSectionProps {
  dict?: any;
  locale?: string;
}

export default function HeroSection({ dict, locale }: HeroSectionProps) {
  const isRTL = locale === "ar";

  const defaultCards = [
    {
      id: 1,
      title: isRTL ? "مركز الأظافر" : "Nails Hub",
      description: isRTL
        ? "دع العملاء يجربون طلاء الأظافر والتصاميم الجاهزة على الأيدي في الوقت الفعلي، مع التكيف مع لون البشرة والإضاءة."
        : "Let customers preview nail shades and pre-designed sets on hands in real time, adapting to skin tone, lighting, and movement for confident choices.",
      image: "/images/gate/vto/img1.png",
      href: "/hub/nails",
    },
    {
      id: 2,
      title: isRTL ? "مركز الشعر" : "Hair Hub",
      description: isRTL
        ? "اكتشف قصات الشعر والألوان افتراضيًا بحركة وملمس واقعيين، مما يشجع على التحويل."
        : "Explore hairstyles and colors virtually with realistic movement and texture, encouraging conversion",
      image: "/images/gate/vto/img2.png",
      href: "/hub/hair",
    },
    {
      id: 3,
      title: isRTL ? "مركز المكياج" : "Makeup Hub",
      description: isRTL
        ? "دع المستخدمين يجربون منتجات مكياج مختلفة، محولين التسوق إلى رحلة غامرة تزيد من الثقة."
        : "Let your users try on different Make-up products, transforming beauty shopping into a personalized, immersive journey that inspires confidence and boosts engagement.",
      image: "/images/gate/vto/img3.png",
      href: "/hub/makeup",
    },
    {
      id: 4,
      title: isRTL ? "مركز العدسات" : "Lenses Hub",
      description: isRTL
        ? "اعرض للعملاء كيف تبدو العدسات اللاصقة في الحياة الواقعية مع تجربة افتراضية واقعية للغاية."
        : "Show customers how your contact lenses look in real life with hyper-realistic virtual try-ons that range from natural enhancements to bold transformations",
      image: "/images/gate/vto/img4.png",
      href: "/hub/lenses",
    },
    {
      id: 5,
      title: isRTL ? "مركز الدمج الذكي" : "Mix’nMatch Hub",
      description: isRTL
        ? "زيادة قيمة السلة من خلال السماح للعملاء بتجربة منتجات متعددة معًا للحصول على مظهر كامل."
        : "Increase basket value by letting customers try multiple products together for a complete, personalized look",
      image: "/images/gate/vto/img5.png",
      href: "/hub/mix-and-match",
    },
  ];

  const [cards, setCards] = useState(defaultCards);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(2);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCards((prev) => {
        const newCards = [...prev];
        const first = newCards.shift();
        if (first) newCards.push(first);
        return newCards;
      });
      setCurrentIndex(2);
    }, 2500);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section className="relative flex flex-col items-center justify-center px-2 py-4 sm:px-4 sm:py-8 md:py-12 lg:py-16">
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          /* - duration: 2s (fast enough to be noticeable)
             - timing: linear (removes the pause at the ends)
             - iteration: infinite
             - direction: alternate (goes back and forth)
          */
          animation: shimmer 2s linear infinite alternate;
        }
      `}</style>

      <div className="from-vto-dark via-vto-dark/95 to-vto-dark absolute inset-0 bg-gradient-to-b"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-4 text-center">
          <Tag
            highlightedText={dict?.vto?.hero?.gateHighlight || "VTO"}
            normalText={dict?.vto?.hero?.gateText || "Gate"}
          />
          <h1 className="font-oxanium text-vto-text-light mx-auto mb-4 px-4 text-center text-2xl leading-tight font-semibold tracking-tight sm:mb-6 sm:text-2xl md:text-3xl lg:text-4xl">
            {dict?.vto?.hero?.title ??
              dict?.gates?.vto?.hero?.title ??
              "Transform How Your Customers Shop Virtually"}
          </h1>
          <p className="font-montserrat text-vto-text-secondary mx-auto max-w-4xl px-4 text-center text-xs sm:text-base md:text-lg lg:text-xl">
            {dict?.vto?.hero?.description ??
              dict?.gates?.vto?.hero?.description ??
              "Revolutionize customer experience with Virtual try-on technologies"}
          </p>
        </div>

        <div className="mb-6 flex flex-row items-center justify-center gap-2 px-4 sm:mb-8 sm:gap-3 md:mb-12 md:gap-4">
          <GradientButton variant="gradient1" size="md" className="hidden sm:block text-xs md:text-base">
            {dict?.vto?.hero?.plansButton ??
              dict?.gates?.vto?.hero?.plansButton ??
              "Plans & Prices"}
            <div className="bg-vto-gradient absolute -bottom-1 left-1/2 h-2 w-4/5 -translate-x-1/2 transform opacity-70 blur-md sm:h-3"></div>
          </GradientButton>
          <GradientButton variant="gradient1" size="sm" className="sm:hidden text-xs md:text-base">
            {dict?.vto?.hero?.plansButton ??
              dict?.gates?.vto?.hero?.plansButton ??
              "Plans & Prices"}
            <div className="bg-vto-gradient absolute -bottom-1 left-1/2 h-2 w-4/5 -translate-x-1/2 transform opacity-70 blur-md sm:h-3"></div>
          </GradientButton>

          <Link href="/demo-store">
            <GradientButton variant="gradient2" size="md" className="hidden sm:block text-xs md:text-base">
              {dict?.vto?.hero?.tryDemoButton ??
                dict?.gates?.vto?.hero?.tryDemoButton ??
                "Try Demo"}
            </GradientButton>
            <GradientButton variant="gradient2" size="sm" className="sm:hidden text-xs md:text-base">
              {dict?.vto?.hero?.tryDemoButton ??
                dict?.gates?.vto?.hero?.tryDemoButton ??
                "Try Demo"}
            </GradientButton>
          </Link>
        </div>
      </div>

      <div className="relative -mx-2 mb-6 w-full overflow-hidden sm:-mx-4 sm:mb-8 md:mb-12 lg:-mx-20">
        <svg
          viewBox="0 0 523 89"
          preserveAspectRatio="none"
          className="absolute top-[-68px] left-1/2 z-[12] h-[89px] w-[120%] -translate-x-1/2 md:hidden"
        >
          <ellipse cx="261.5" cy="44.5" rx="261.5" ry="44.5" fill="#05142A" />
        </svg>
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          className="absolute top-[80%] lg:top-[81%] min-[1125px]:top-[80%] min-[1200px]:top-[78%] xl:top-[77%] min-[1400px]:top-[76%] left-0 z-[20] w-full"
        >
          <path
            d="M0,200 
            C360,80 1080,80 1440,200 
            L1440,300 
            L0,300 
            Z"
            fill="#05142A"
          />
        </svg>
        <div
          className="relative flex w-full items-center justify-center sm:justify-start transition-transform duration-700 gap-4 md:gap-8"
          style={
            {
              "--card-gap": "0.75rem",
            } as React.CSSProperties
          }
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {cards.map((card, index) => {
            const position = index - currentIndex;
            const isCenter = position === 0;
            const isVisible = position >= -1 && position <= 2;

            if (!isVisible) return null;

            let cardStyle: React.CSSProperties = {};
            const cardClass = `relative transform transition-all duration-500 ease-out ${Math.abs(position) > 1 ? "hidden md:block" : ""}`;

            const opacity = isCenter
              ? 1
              : Math.max(0.6, 1 - Math.abs(position) * 0.2);
            const translateX = position * 2;

            cardStyle = {
              transform: `translateX(${translateX}px)`,
              opacity: opacity,
              zIndex: 10 - Math.abs(position),
            };

            return (
              <div key={card.id} className={cardClass} style={cardStyle}>
                <Link
                  href={card.href}
                  className="group block transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <div
                    className="aspect-[3/4] w-[223px] overflow-hidden rounded-2xl border border-white/20 bg-black/20 backdrop-blur-sm md:w-[360px] md:rounded-3xl lg:w-[432px]"
                    style={{ margin: 0 }}
                  >
                    <div className="relative h-full">
                      <img
                        src={card.image}
                        alt={`${card.title} Demo`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="from-vto-dark via-vto-dark/60 absolute inset-0 bg-gradient-to-t to-transparent"></div>
                      <div className="absolute right-0 bottom-2 left-0 p-3 sm:p-4 md:p-5 lg:p-6">
                        <div className="mb-5 flex flex-col items-start gap-1 sm:mb-2 md:flex-row md:items-center md:gap-14">
                          <h3 className="font-oxanium mb-2 ml-2 text-lg font-semibold tracking-[4px] text-white md:mb-0 md:ml-0 md:text-2xl md:tracking-normal">
                            {card.title}
                          </h3>

                          {/* Explore Button */}
                          <div className="relative ml-2 flex h-[32px] w-[140px] shrink-0 items-center justify-center gap-[2px] overflow-hidden rounded-[25px] border border-white/10 bg-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-colors group-hover:bg-white/30 md:ml-0 md:h-[24px] md:w-[88px]">
                            <div className="animate-shimmer absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>

                            <svg
                              className="relative z-10 mb-1"
                              width="16"
                              height="20"
                              viewBox="0 0 16 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M4.66666 15.3333L11.3333 8.66663M11.3333 8.66663H4.66666M11.3333 8.66663V15.3333"
                                stroke="url(#paint0_linear_13517_10075)"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <defs>
                                <linearGradient
                                  id="paint0_linear_13517_10075"
                                  x1="4.66666"
                                  y1="12"
                                  x2="11.3364"
                                  y2="12"
                                  gradientUnits="userSpaceOnUse"
                                >
                                  <stop stopColor="#4AFF35" />
                                  <stop offset="0.23" stopColor="#32FE6F" />
                                  <stop offset="0.5" stopColor="#18FEAD" />
                                  <stop offset="0.7" stopColor="#08FED5" />
                                  <stop offset="0.8" stopColor="#02FEE4" />
                                </linearGradient>
                              </defs>
                            </svg>

                            <span
                              className="font-montserrat relative z-10 text-sm font-medium"
                              style={{
                                background:
                                  "linear-gradient(90deg, #4AFF35 0%, #32FE6F 23%, #18FEAD 50%, #08FED5 70%, #02FEE4 80%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                              }}
                            >
                              {isRTL ? "اكتشف" : "Explore"}
                            </span>
                          </div>
                        </div>

                        <p className="font-montserrat hidden font-medium text-white/90 md:block md:text-sm lg:text-base">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>

                {isCenter && (
                  <div className="from-vto-gradient-start via-vto-gradient-end to-vto-gradient-start absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r opacity-20 blur-xl sm:rounded-3xl"></div>
                )}
              </div>
            );
          })}
        </div>

        <div className="from-vto-dark to-vto-dark pointer-events-none absolute inset-0 bg-gradient-to-r via-transparent"></div>
      </div>
    </section>
  );
}
