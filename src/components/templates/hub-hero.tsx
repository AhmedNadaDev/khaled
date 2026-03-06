"use client";

import { useEffect, useState } from "react";

import GradientButton from "../button/gradient-button";
import Link from "next/link";

interface HubHeroProps {
  hubImgPath?: string;
  video?: string;
  hubName?: string;
  title?: string;
  subtitle?: string;
  dict?: {
    hubHero?: {
      hubText: string;
      plansAndPrices: string;
      tryDemo: string;
    };
  };
  locale?: string;
}

interface Star {
  id: number;
  top: string;
  left: string;
  size: string;
  opacity: number;
  delay: string;
}

const StarField = () => {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1 + "px",
      opacity: Math.random() * 0.7 + 0.3,
      delay: Math.random() * 5 + "s",
    }));
    setStars(generatedStars);
  }, []);

  if (stars.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute animate-pulse rounded-full bg-white"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

export default function HubHero({
  hubImgPath = "/images/makeup-hub.gif",
  video,
  hubName,
  title,
  subtitle,
  dict,
  locale,
}: HubHeroProps) {
  const fallbackData = {
    hubText: "Hub",
    plansAndPrices: "Plans & Prices",
    tryDemo: "Try Demo",
  };

  const data = dict?.hubHero || fallbackData;

  const maskStyles: React.CSSProperties = {
    WebkitMaskImage:
      "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
    WebkitMaskComposite: "intersect",
    maskImage:
      "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
    maskComposite: "intersect",
  };

  const MediaElement = () => {
    if (video) {
      return (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full rounded-lg object-cover object-center"
          style={maskStyles}
        />
      );
    }
    return (
      <img
        src={hubImgPath}
        alt="Virtual Makeup Experience"
        className="h-full w-full rounded-lg object-cover object-center"
        style={maskStyles}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = "/images/hub/3.png";
        }}
      />
    );
  };

  return (
    <section
      className={`boxed-section relative overflow-hidden pt-20 sm:pt-24`}
    >
      <StarField />

      <div className="bg-nova-blue absolute top-18 left-4 h-48 w-48 rounded-full opacity-75 blur-[150px] sm:h-64 sm:w-64 lg:h-96 lg:w-96"></div>
      <div className="bg-nova-blue absolute top-18 right-4 h-48 w-48 rounded-full opacity-75 blur-[150px] sm:h-64 sm:w-64 lg:h-96 lg:w-96"></div>

      <div className="relative z-10 mx-auto max-w-7xl lg:hidden">
        <div className="relative mb-8 flex items-center justify-center">
          <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px]">
            <MediaElement />
          </div>
        </div>

        <div className="space-y-4 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 backdrop-blur sm:px-4 lg:mx-0">
            <span className="font-oxanium gradient-text text-sm font-bold sm:text-base">
              {hubName}
            </span>
            <span className="font-oxanium text-nova-text-light text-sm font-bold sm:text-base">
              {data.hubText}
            </span>
          </div>

          <h1 className="mb-2 font-oxanium text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
            {title}
          </h1>

          <p className="text-nova-text-light font-montserrat mx-auto max-w-lg text-sm leading-relaxed sm:text-base lg:mx-0 lg:text-xl">
            {subtitle}
          </p>

          <div className="flex flex-row justify-center gap-2 sm:gap-3 max-w-[316px] md:max-w-[416px] mx-auto">
            <Link href={"/pricing"} className="flex-1">
              <GradientButton
                variant="orange"
                className="flex min-h-[52px] w-full items-center justify-center whitespace-nowrap"
                size="sm"
              >
                <span className="text-xs sm:text-sm">{data.plansAndPrices}</span>
              </GradientButton>
            </Link>
            <Link href="/demo-store" className="flex-1 flex flex-col justify-around">
              <GradientButton
                variant="gradient1"
                className="flex items-center justify-center whitespace-nowrap"
                size="sm"
                fullWidth={true}
              >
                <span className="text-xs sm:text-sm">{data.tryDemo}</span>
              </GradientButton>
              {/* <button className="bg-nova-dark border-nova-border text-nova-text-light font-montserrat hover:bg-nova-dark/80 relative flex min-h-[52px] w-full items-center justify-center overflow-hidden rounded-full border-2 px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-colors">
                {data.tryDemo}
                <div className="from-nova-border via-nova-text-gray to-nova-text-light nova-glow absolute right-4 bottom-0 left-4 h-3 bg-gradient-to-r"></div>
              </button> */}
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 grid hidden items-center justify-between gap-12 lg:grid lg:grid-cols-2">
        <div className="space-y-8 text-start">
          <div
            className={`inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur ${
              locale === "ar" ? "flex-row-reverse" : ""
            }`}
          >
            <span className="font-oxanium gradient-text text-base font-bold">
              {hubName}
            </span>
            <span className="font-oxanium text-nova-text-light text-base font-bold">
              {data.hubText}
            </span>
          </div>

          <h1 className="font-oxanium relative max-w-[668px] text-5xl leading-tight font-semibold tracking-tight text-white capitalize">
            {title}
          </h1>

          <p className="text-nova-text-light font-montserrat max-w-[525px] text-xl">
            {subtitle}
          </p>

          <div className="flex flex-row gap-1">
            <Link href={`/pricing?type=${hubName?.replace(/\s+/g, "")}`}>
              <GradientButton variant="orange">
                {data.plansAndPrices}
              </GradientButton>
            </Link>
            <Link href="/demo-store" className="ms-2">
              <GradientButton variant="gradient1">
                {data.tryDemo}
              </GradientButton>
            </Link>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative h-[498px] w-[528px]">
            <MediaElement />
          </div>
        </div>
      </div>
    </section>
  );
}
