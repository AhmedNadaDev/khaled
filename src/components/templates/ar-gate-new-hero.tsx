"use client";
import { useEffect, useState } from "react";
import GradientButton from "@/components/button/gradient-button";
import Link from "next/link";
import Tag from "@/components/Tag";

interface StarData {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
}

interface ArGateNewHeroProps {
  suiteName: string;
  suiteText: string;
  title: string;
  description: string;
  image: string;
  dict?: any;
  isRTL?: boolean;
}

const ArGateNewHero = ({
  suiteName,
  suiteText,
  title,
  description,
  image,
  dict,
  isRTL = false,
}: ArGateNewHeroProps) => {
  const [stars, setStars] = useState<StarData[]>([]);

  useEffect(() => {
    const generatedStars = [...Array(100)].map((_, i) => {
      const size = Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 2 : 3;
      const opacity = 0.2 + Math.random() * 0.6;
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size,
        opacity,
      };
    });
    setStars(generatedStars);
  }, []);

  return (
    <>
      {/* Background with stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              boxShadow: star.size > 1 ? `0 0 ${star.size * 2}px rgba(255, 255, 255, ${star.opacity * 0.5})` : 'none',
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden md:py-32 lg:py-48 py-24 boxed-section">
        {/* Mobile Layout */}
        <div className="mx-auto max-w-7xl lg:hidden">
          <div className="relative mb-8 flex items-center justify-center">
            <div className="relative">
              <img
                src={image}
                alt={`${suiteName} Experience`}
                className="h-full w-full rounded-lg object-cover object-center"
              />
            </div>
          </div>

          <div className="space-y-4 text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 backdrop-blur sm:px-4 lg:mx-0">
              <span className="font-oxanium nova-text-gradient text-sm font-bold sm:text-base">
                {suiteName}
              </span>
              <span className="font-oxanium text-nova-text-light text-sm font-bold sm:text-base">
                {suiteText}
              </span>
            </div>

            <h1 className="font-oxanium text-xl leading-tight font-medium tracking-tight sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
              {title}
            </h1>

            <p className="text-nova-text-light font-montserrat mx-auto max-w-lg text-sm leading-relaxed sm:text-base lg:mx-0 lg:text-xl">
              {description}
            </p>

            <div className="flex flex-row justify-center gap-2 sm:gap-3">
              <Link
                href={`/pricing?type=${suiteName?.replace(/\s+/g, "")}`}
              >
                <GradientButton
                  className="flex items-center justify-center whitespace-nowrap"
                  size="sm"
                >
                  {dict?.lipContour?.hero?.ctaButtons?.plansAndPrices ||
                    dict?.techHero?.plansAndPrices ||
                    "Plans & Prices"}
                </GradientButton>
              </Link>
              <Link href="/demo-store">
                <GradientButton size="sm" className="relative flex items-center justify-center overflow-hidden rounded-full text-sm font-bold whitespace-nowrap transition-colors">
                  {dict?.lipContour?.hero?.ctaButtons?.tryDemo ||
                    dict?.hubHero?.tryDemo ||
                    "Try Demo"}
                </GradientButton>
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="mx-auto grid hidden items-center gap-8 lg:grid lg:grid-cols-2">
          <div className="space-y-8 text-start">
            <div className="inline-flex items-center gap-2 rounded-full py-2">
            <Tag 
              highlightedText={suiteName || "Tech"} 
              normalText="Gate" 
            />
            </div>

            <h1 className="font-oxanium text-4xl leading-tight font-medium tracking-tight xl:text-5xl">
              {title}
            </h1>

            <p className="text-[#F0F1F1] font-montserrat text-xl">
              {description}
            </p>

            <div className="flex flex-row gap-1">
              <Link href={`/pricing?type=${suiteName?.replace(/\s+/g, "")}`}>
                <GradientButton
                  className="flex items-center justify-center whitespace-nowrap text-base font-semibold"
                  variant="orange"
                  size="sm" 
                >
                  {dict?.lipContour?.hero?.ctaButtons?.plansAndPrices ||
                    dict?.techHero?.plansAndPrices ||
                    "Plans & Prices"}
                </GradientButton>
              </Link>
              <Link href="/demo-store" className="ml-2">
                <GradientButton variant="gradient1" size="sm" className="">
                  {dict?.lipContour?.hero?.ctaButtons?.tryDemo ||
                    dict?.hubHero?.tryDemo ||
                    "Try Demo"}
                </GradientButton>
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative max-h-[550px] max-w-[550px]">
              <img
                src={image}
                alt={`${suiteName} Experience`}
                className="h-full w-full rounded-lg object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ArGateNewHero;
