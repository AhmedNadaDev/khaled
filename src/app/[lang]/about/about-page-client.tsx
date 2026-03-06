"use client";

import {
  BarChart3,
  Globe2,
  Heart,
  Leaf,
  Lightbulb,
  Link as LinkIcon,
  Palette,
  Rocket,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

import AnimatedLines from "@/components/AnimatedLines";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";

interface StarData {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
}

interface AboutPageClientProps {
  locale: string;
  dict: any;
}

export default function AboutPageClient({
  locale,
  dict,
}: AboutPageClientProps) {
  const [currentCard, setCurrentCard] = useState(0);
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

  const coreValues = [
    {
      icon: Lightbulb,
      title: dict.about.coreValues.values[0].title,
      description: dict.about.coreValues.values[0].description,
    },
    {
      icon: Heart,
      title: dict.about.coreValues.values[1].title,
      description: dict.about.coreValues.values[1].description,
    },
    {
      icon: Shield,
      title: dict.about.coreValues.values[2].title,
      description: dict.about.coreValues.values[2].description,
    },
    {
      icon: Leaf,
      title: dict.about.coreValues.values[3].title,
      description: dict.about.coreValues.values[3].description,
    },
    {
      icon: Users,
      title: dict.about.coreValues.values[4].title,
      description: dict.about.coreValues.values[4].description,
    },
  ];

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % coreValues.length);
    }, 3000); // Change card every 3 seconds

    return () => clearInterval(interval);
  }, [coreValues.length]);

  const whyNovagates = [
    {
      icon: Target,
      title: dict.about.whyNovagates.features[0].title,
      description: dict.about.whyNovagates.features[0].description,
      color: "text-green-400",
    },
    {
      icon: BarChart3,
      title: dict.about.whyNovagates.features[1].title,
      description: dict.about.whyNovagates.features[1].description,
      color: "text-blue-400",
    },
    {
      icon: LinkIcon,
      title: dict.about.whyNovagates.features[2].title,
      description: dict.about.whyNovagates.features[2].description,
      color: "text-gray-400",
    },
    {
      icon: Palette,
      title: dict.about.whyNovagates.features[3].title,
      description: dict.about.whyNovagates.features[3].description,
      color: "text-pink-400",
    },
    {
      icon: Globe2,
      title: dict.about.whyNovagates.features[4].title,
      description: dict.about.whyNovagates.features[4].description,
      color: "text-orange-400",
    },
    {
      icon: Zap,
      title: dict.about.whyNovagates.features[5].title,
      description: dict.about.whyNovagates.features[5].description,
      color: "text-yellow-400",
    },
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden text-white"
      style={{ backgroundColor: "#0d101d" }}
    >
      <NovaGatesNavbar dict={dict} locale={locale} />
      {/* Starry background effect */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {/* Define the floating animation */}
        <style>{`
    @keyframes float-around {
      0% { transform: translate(0, 0); }
      25% { transform: translate(50px, -30px); }
      50% { transform: translate(-20px, 40px); }
      75% { transform: translate(-40px, -10px); }
      100% { transform: translate(0, 0); }
    }
    
    /* This class combines your existing pulse (twinkle) with the new float movement */
    .animate-star {
      animation: float-around infinite linear, pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
  `}</style>

        <div
          className="animate-star absolute top-20 left-20 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "15s, 2s" }} // 15s to move around, 2s to twinkle
        ></div>

        <div
          className="animate-star absolute top-40 left-40 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "18s, 3s", animationDelay: "1s" }}
        ></div>

        <div
          className="animate-star absolute top-60 left-60 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "20s, 1.5s", animationDelay: "2s" }}
        ></div>

        <div
          className="animate-star absolute top-80 left-80 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "12s, 2.5s", animationDelay: "0.5s" }}
        ></div>

        <div
          className="animate-star absolute top-32 right-32 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "25s, 2s", animationDelay: "1.5s" }}
        ></div>

        <div
          className="animate-star absolute top-52 right-52 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "22s, 3s", animationDelay: "2.5s" }}
        ></div>

        <div
          className="animate-star absolute top-72 right-72 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "17s, 1.8s", animationDelay: "0.8s" }}
        ></div>

        <div
          className="animate-star absolute top-92 right-92 h-1 w-1 rounded-full bg-white"
          style={{ animationDuration: "19s, 2.2s", animationDelay: "1.8s" }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 px-4 pt-20 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-8 text-center">
            <div className="space-y-6">
              <h1 className="text-5xl leading-tight font-bold sm:text-4xl">
                <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  {dict.about.hero.title}
                </span>
                <br />
                <span className="text-xl font-semibold text-white sm:text-2xl">
                  {dict.about.hero.subtitle}
                </span>
              </h1>
              <p className="mx-auto max-w-5xl text-base leading-relaxed font-normal text-white/80 sm:text-lg lg:text-xl">
                {dict.about.hero.description}
              </p>
            </div>
          </div>
        </div>

        {/* About Line Image */}
        <div className="mt-8 flex justify-center">
          <div className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-xl">
            <AnimatedLines />
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="relative z-10 px-4 py-8 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-8 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
              {dict.about.story.title}
            </h2>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div className="order-2 space-y-6 text-center md:text-start lg:order-1">
                <h3 className="text-2xl font-bold text-white">
                  {dict.about.story.subtitle}
                </h3>
                <p className="text-xl leading-relaxed text-white/80">
                  {dict.about.story.description}
                </p>
              </div>
              <div className="order-1 flex justify-center lg:order-2">
                <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-xl">
                  <video
                    src="/videos/rocket.mp4"
                    // 1. Changed blend mode to 'screen' (best for removing black backgrounds)
                    // 2. Removed the shadow class because shadows interfere with blend-mode-screen
                    className="h-auto w-full rounded-xl object-cover mix-blend-screen"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      // 3. Changed mask to a radial gradient for a natural, circular fade
                      WebkitMaskImage:
                        "radial-gradient(circle, black 40%, transparent 95%)",
                      maskImage:
                        "radial-gradient(circle, black 40%, transparent 95%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="relative z-10 px-4 pt-20 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
              {dict.about.mission.title}
            </h2>
            <p className="mx-auto max-w-6xl text-xl leading-relaxed text-white/80">
              {dict.about.mission.description}
            </p>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="relative z-10 px-4 pt-20 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
              {dict.about.vision.title}
            </h2>
            <p className="mx-auto max-w-6xl text-xl leading-relaxed text-white/80">
              {dict.about.vision.description}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="relative z-10 px-4 pt-20 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
              {dict.about.coreValues.title}
            </h2>
            <p className="mx-auto max-w-4xl text-xl leading-relaxed text-white/80">
              {dict.about.coreValues.subtitle}
            </p>
          </div>

          {/* Desktop Grid Layout */}
          <div className="hidden grid-cols-2 gap-6 md:grid lg:grid-cols-4">
            {coreValues.map((value, index) => {
              let colClass = "";
              if (index === 0)
                colClass = "lg:col-span-2 lg:col-start-1"; // Innovation - tengah kiri
              else if (index === 1)
                colClass = "lg:col-span-2 lg:col-start-3"; // Human-Centered - tengah kanan (berdekatan tanpa gap)
              else if (index === 2)
                colClass = "lg:col-span-4 lg:max-w-2xl lg:mx-auto"; // Trust - tengah
              else if (index === 3)
                colClass = "lg:col-span-2 lg:col-start-1"; // Simplicity - kiri bawah
              else if (index === 4) colClass = "lg:col-span-2 lg:col-start-3"; // Collaboration - kanan bawah

              return (
                <div
                  key={index}
                  className={`relative flex min-h-[200px] flex-col justify-center rounded-lg p-4 transition-all duration-300 hover:scale-105 ${colClass} `}
                  style={{ backgroundColor: "#0d101d" }}
                >
                  {/* Border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 p-[1px]">
                    <div
                      className="h-full w-full rounded-lg"
                      style={{ backgroundColor: "#0d101d" }}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex h-full flex-col justify-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-green-500">
                      <value.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-white">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/80">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden">
            <div className="relative">
              {/* Carousel Container */}
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-300 ease-in-out"
                  style={{
                    transform: `translateX(${locale === "ar" ? `${currentCard * 100}` : `-${currentCard * 100}`}%)`,
                  }}
                >
                  {coreValues.map((value, index) => (
                    <div key={index} className="w-full flex-shrink-0 px-4">
                      <div
                        className="relative flex min-h-[300px] flex-col justify-center rounded-lg p-6"
                        style={{ backgroundColor: "#0d101d" }}
                      >
                        {/* Border */}
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 p-[1px]">
                          <div
                            className="h-full w-full rounded-lg"
                            style={{ backgroundColor: "#0d101d" }}
                          ></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 flex h-full flex-col justify-center">
                          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-green-500">
                            <value.icon className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="mb-3 text-start text-xl font-bold text-white">
                            {value.title}
                          </h3>
                          <p className="text-start text-base leading-relaxed text-white/80">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="mt-6 flex justify-center space-x-2">
                {coreValues.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentCard(index)}
                    className={`h-3 w-3 rounded-full transition-colors ${
                      index === currentCard ? "bg-cyan-400" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="relative z-10 px-4 pt-20 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto max-w-6xl">
          <div className="space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
              {dict.about.team.title}
            </h2>
            <h3 className="text-2xl font-bold text-white">
              {dict.about.team.subtitle}
            </h3>
            <p className="mx-auto max-w-5xl text-xl leading-relaxed text-white/80">
              Behind Novagates is a team of innovators, engineers, designers,
              and strategists who share one belief that shopping online should
              feel effortless, inspiring, and deeply personal. With expertise
              across AI, AR, VR, retail, and digital strategy, we combine
              technical excellence with creative vision to deliver solutions
              that don't just work .... they wow.
            </p>
          </div>
        </div>
      </section>

      {/* Why Novagates Section */}
      <section className="relative z-10 px-4 pt-12 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto hidden max-w-7xl md:block">
          <div className="mb-16 space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
              {dict.about.whyNovagates.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {whyNovagates.map((feature, index) => (
              <div
                key={index}
                className="flex min-h-[280px] flex-col justify-center rounded-lg border border-white/10 bg-[#FFFFFF1A] p-6 text-center transition-all duration-300 hover:border-white/20"
              >
                <div
                  className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-lg ${feature.color}`}
                >
                  <feature.icon className="h-10 w-10" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Mobile View */}
        <div className="md:hidden">
          <div className="relative">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{
                  transform: `translateX(${locale === "ar" ? `${currentCard * 100}` : `-${currentCard * 100}`}%)`,
                }}
              >
                {whyNovagates.map((value, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="relative flex h-[280px] flex-col rounded-lg bg-[#FFFFFF1A] p-6">
                      {/* Border */}
                      {/* <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 p-[1px]">
                        <div
                          className="h-full w-full rounded-lg"
                          style={{ backgroundColor: "#ddd" }}
                        ></div>
                      </div> */}

                      {/* Content */}
                      <div className="relative z-10 flex h-full flex-col justify-center gap-2">
                        <div className="mb-4 flex">
                          <value.icon className="h-8 w-8 text-green-500" />
                        </div>
                        <h3 className="mb-3 text-start text-xl font-bold text-white">
                          {value.title}
                        </h3>
                        <p className="text-start text-base leading-relaxed text-white/80">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="mt-6 flex justify-center space-x-2">
              {coreValues.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentCard(index)}
                  className={`h-3 w-3 rounded-full transition-colors ${
                    index === currentCard ? "bg-cyan-400" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Mobile View */}
      </section>

      {/* Transform Your Digital Journey Section */}
      <section className="relative z-10 px-4 pt-20 pb-2 sm:px-6 md:pb-5 lg:px-32">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
            {dict.about.cta.title}
          </h2>
          <p className="text-xl leading-relaxed text-white/80">
            {dict.about.cta.description}
          </p>
          <Button
            size="lg"
            className="bg-green-500 px-8 py-4 text-lg text-white hover:bg-green-600"
          >
            {dict.about.cta.button}
          </Button>
        </div>
      </section>

      {/* Are You Ready To Launch VTO Gate Section */}
      <div
        className="relative min-h-screen overflow-hidden"
        style={{ backgroundColor: "#0d101d" }}
      >
        {/* Background with stars */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "#0d101d" }}
          ></div>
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
            {/* Hero Section */}
            <div className="mb-8 flex flex-col items-center justify-between gap-8 sm:mb-12 sm:gap-10 md:mb-16 md:gap-12 lg:flex-row">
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
                            "linear-gradient(90deg, #ffffff 0%, #14B8A6 50%, #0D9488 100%)",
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
              <div className="max-w-2xl flex-1 text-center lg:text-start">
                <h1 className="mb-4 text-lg leading-tight font-bold text-white sm:mb-6 sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
                  {dict.about.vtoGateLaunch.title}{" "}
                  <span className="text-green-400">
                    {dict.about.vtoGateLaunch.titleHighlight}
                  </span>
                </h1>
                <p className="mb-6 text-sm leading-relaxed text-gray-300 sm:mb-8 sm:text-base md:text-lg lg:text-xl">
                  {dict.about.vtoGateLaunch.description}
                </p>

                {/* Platform SDKs */}
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                  {/* Web Platforms SDKs */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:gap-4 sm:p-6">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg sm:h-12 sm:w-12"
                      style={{ backgroundColor: "#14B8A6" }}
                    >
                      <svg
                        className="h-5 w-5 text-white sm:h-6 sm:w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white sm:text-lg">
                        {dict.about.vtoGateLaunch.webPlatforms}{" "}
                        <span className="text-green-400">
                          {dict.about.vtoGateLaunch.sdkText}
                        </span>
                      </h3>
                    </div>
                  </div>

                  {/* Mobile Platforms SDKs */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:gap-4 sm:p-6">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg sm:h-12 sm:w-12"
                      style={{ backgroundColor: "#14B8A6" }}
                    >
                      <svg
                        className="h-5 w-5 text-white sm:h-6 sm:w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white sm:text-lg">
                        {dict.about.vtoGateLaunch.mobilePlatforms}{" "}
                        <span className="text-green-400">
                          {dict.about.vtoGateLaunch.sdkText}
                        </span>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="mb-8 grid gap-4 sm:mb-12 sm:gap-6 md:mb-16 md:grid-cols-3 md:gap-8">
              {/* Launch Gates */}
              <div className="group relative rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:p-6 md:p-8 md:text-start">
                <h3 className="mb-3 text-lg font-bold text-white sm:mb-4 sm:text-xl md:text-2xl">
                  {dict.about.vtoGateLaunch.launchGates.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  {dict.about.vtoGateLaunch.launchGates.description}
                </p>
                <a
                  href="/gate"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-6 sm:py-3"
                >
                  {dict.about.vtoGateLaunch.launchGates.buttonText}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>

              {/* Launch Hubs */}
              <div className="group relative rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:p-6 md:p-8 md:text-start">
                <h3 className="mb-3 text-lg font-bold text-white sm:mb-4 sm:text-xl md:text-2xl">
                  {dict.about.vtoGateLaunch.launchHubs.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  {dict.about.vtoGateLaunch.launchHubs.description}
                </p>
                <a
                  href="/hub"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-6 sm:py-3"
                >
                  {dict.about.vtoGateLaunch.launchHubs.buttonText}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>

              {/* Launch Technologies */}
              <div className="group relative rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:p-6 md:p-8 md:text-start">
                <h3 className="mb-3 text-lg font-bold text-white sm:mb-4 sm:text-xl md:text-2xl">
                  {dict.about.vtoGateLaunch.launchTechnologies.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  {dict.about.vtoGateLaunch.launchTechnologies.description}
                </p>
                <a
                  href="/tech"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-6 sm:py-3"
                >
                  {dict.about.vtoGateLaunch.launchTechnologies.buttonText}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Supported Platforms */}
            <div className="text-center">
              <p className="text-sm text-gray-400 sm:text-base">
                {dict.about.vtoGateLaunch.supportedPlatforms}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer dict={dict} locale={locale} />
    </div>
  );
}
