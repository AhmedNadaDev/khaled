"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Globe,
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

import { Button } from "@/components/ui/button";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import { defaultTechLaunchDict } from "@/utils/default-dict";

interface StarData {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
}

export default function AboutUsPage() {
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
      title: "Innovation",
      description:
        "We constantly push the boundaries of what's possible in smart commerce technology.",
    },
    {
      icon: Heart,
      title: "Human-Centered",
      description:
        "Every solution we create puts people and their experiences at the center.",
    },
    {
      icon: Shield,
      title: "Trust",
      description:
        "We build secure, reliable technologies that businesses can depend on.",
    },
    {
      icon: Leaf,
      title: "Simplicity",
      description:
        "Complex technology should feel simple and intuitive to use.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We believe the best solutions come from working together.",
    },
  ];

  const whyNovagates = [
    {
      icon: Target,
      title: "Hyper-Personalized Experiences",
      description:
        "Deliver tailored journeys that resonate with every customer, boosting engagement and loyalty.",
      color: "text-green-400",
    },
    {
      icon: BarChart3,
      title: "Actionable Real-Time Analytics",
      description:
        "Provide brands with instant insights into customer behavior to make smarter, data-driven decisions.",
      color: "text-blue-400",
    },
    {
      icon: LinkIcon,
      title: "Effortless Integrations",
      description:
        "Our SDKs and Plugins easily connect with your existing platforms and tools without disrupting workflows.",
      color: "text-gray-400",
    },
    {
      icon: Palette,
      title: "White-Label Flexibility",
      description:
        "Keep your brand front and center with fully customizable solutions carrying your identity.",
      color: "text-pink-400",
    },
    {
      icon: Globe2,
      title: "Global Privacy Compliance",
      description:
        "Our security is fully aligned with international data protection and privacy standards, ensuring compliance and trust.",
      color: "text-orange-400",
    },
    {
      icon: Zap,
      title: "Cutting-Edge Technologies",
      description:
        "We leverage advanced technologies to deliver hyper-realistic, interactive, and future-ready digital experiences.",
      color: "text-yellow-400",
    },
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden text-white"
      style={{ backgroundColor: "#0d101d" }}
    >
      <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      {/* Starry background effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 h-1 w-1 animate-pulse rounded-full bg-white"></div>
        <div
          className="absolute top-40 left-40 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-60 left-60 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-80 left-80 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "0.5s" }}
        ></div>
        <div
          className="absolute top-32 right-32 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "1.5s" }}
        ></div>
        <div
          className="absolute top-52 right-52 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "2.5s" }}
        ></div>
        <div
          className="absolute top-72 right-72 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "0.8s" }}
        ></div>
        <div
          className="absolute top-92 right-92 h-1 w-1 animate-pulse rounded-full bg-white"
          style={{ animationDelay: "1.8s" }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-8 text-center">
            <div className="space-y-6">
              <h1 className="text-5xl leading-tight font-extrabold sm:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Novagates
                </span>
                <br />
                <span className="text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                  Where Smart Commerce Meets Future-Ready Technologies
                </span>
              </h1>
              <p className="mx-auto max-w-5xl text-base leading-relaxed font-normal text-white/80 sm:text-lg lg:text-xl">
                Novagates merges AI, AR, VR, and VTO to create technologies that
                transcend imagination. Alongside our cutting-edge innovations,
                we excel in developing all types of projects delivering
                powerful, scalable, and tailored digital solutions. We push the
                boundaries to empower brands to be explored virtually in the
                same way they are experienced in the physical world transforming
                customers' online experience to feel as realistic as it can get.
              </p>
            </div>
          </div>
        </div>

        {/* About Line Image */}
        <div className="mt-16 flex justify-center">
          <div className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-xl">
            <img
              src="/images/about-line.png"
              alt="About line decoration"
              className="h-auto w-full rounded-xl object-cover shadow-[0_0_50px_10px_rgba(0,0,0,0.7)]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                WebkitMaskComposite: "intersect",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-8 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              Our Story
            </h2>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div className="space-y-6 text-start">
                <h3 className="text-2xl font-bold text-white">The Journey</h3>
                <p className="text-xl leading-relaxed text-white/80">
                  Born from the intersection of lifestyle, beauty, fun,
                  e-commerce, and technology, Novagates emerged with a vision to
                  transform how people experience online commerce. We saw the
                  gap between digital and physical experiences and set out to
                  bridge it with innovative technology.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-xl">
                  <img
                    src="/images/rockket.png"
                    alt="Rocket illustration"
                    className="h-auto w-full rounded-xl object-cover shadow-[0_0_50px_10px_rgba(0,0,0,0.7)]"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                      WebkitMaskComposite: "intersect",
                      maskImage:
                        "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                      maskComposite: "intersect",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              Our Mission
            </h2>
            <p className="mx-auto max-w-6xl text-xl leading-relaxed text-white/80">
              To empower brands and retailers with immersive, intelligent
              technologies that create meaningful connections between customers
              and products, transforming online commerce into an engaging,
              personalized experience that drives both satisfaction and sales.
            </p>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              Our Vision
            </h2>
            <p className="mx-auto max-w-6xl text-xl leading-relaxed text-white/80">
              We envision a future where shopping is interactive, personalized,
              and emotionally engaging. Where every digital interaction feels as
              natural and satisfying as a physical experience, but faster, more
              precise, and infinitely more convenient.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              Core Values
            </h2>
            <p className="mx-auto max-w-4xl text-xl leading-relaxed text-white/80">
              Principles that power progress. At Novagates our values guide
              everything we create and deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((value, index) => {
              let colClass = "";
              if (index === 0)
                colClass = "lg:col-span-2 lg:col-start-1"; // Innovation - kiri atas
              else if (index === 1)
                colClass = "lg:col-span-2 lg:col-start-3"; // Human-Centered - kanan atas (berdekatan)
              else if (index === 2)
                colClass = "lg:col-span-5 lg:max-w-2xl lg:mx-auto"; // Trust - tengah
              else if (index === 3)
                colClass = "lg:col-span-2 lg:col-start-1"; // Simplicity - kiri bawah
              else if (index === 4) colClass = "lg:col-span-2 lg:col-start-3"; // Collaboration - kanan bawah (berdekatan)

              return (
                <div
                  key={index}
                  className={`relative flex min-h-[200px] flex-col items-center justify-center rounded-lg p-4 text-center transition-all duration-300 hover:scale-105 ${colClass}`}
                  style={{ backgroundColor: "#0d101d" }}
                >
                  {/* Gradient Border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 p-[1px]">
                    <div
                      className="h-full w-full rounded-lg"
                      style={{ backgroundColor: "#0d101d" }}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex h-full flex-col items-center justify-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-green-500">
                      <value.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-white">
                      {value.title}
                    </h3>
                    <p className="text-center text-sm leading-relaxed text-white/80">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-6xl">
          <div className="space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              Our Team
            </h2>
            <h3 className="text-2xl font-bold text-white">
              Professionals You Can Rely on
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
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 space-y-6 text-center">
            <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              Why Novagates?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {whyNovagates.map((feature, index) => (
              <div
                key={index}
                className="flex min-h-[280px] flex-col justify-center rounded-lg border border-white/10 p-6 text-center transition-all duration-300 hover:border-white/20"
                style={{ backgroundColor: "#0d101d" }}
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
      </section>

      {/* Transform Your Digital Journey Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-32">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <h2 className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
            Transform Your Digital Journey
          </h2>
          <p className="text-xl leading-relaxed text-white/80">
            Let's build seamless, future-ready experiences that redefine how
            your customers connect with your brand and decide.
          </p>
          <Button
            size="lg"
            className="bg-green-500 px-8 py-4 text-lg text-white hover:bg-green-600"
          >
            Start Your Journey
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
                  Are You Ready To Launch{" "}
                  <span className="text-green-400">VTO Gate?</span>
                </h1>
                <p className="mb-6 text-sm leading-relaxed text-gray-300 sm:mb-8 sm:text-base md:text-lg lg:text-xl">
                  SDKs and Plugins for Smooth Integration in Websites & Mobile
                  Applications. Whether you're running an online store or a
                  mobile app, we've got you covered.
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
                        Web Platforms{" "}
                        <span className="text-green-400">SDKs</span>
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
                        Mobile Platforms{" "}
                        <span className="text-green-400">SDKs</span>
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
                  Launch Gates
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  Gateway to every hub and technology, anytime you need it,
                  always within reach
                </p>
                <a
                  href="/gate"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-6 sm:py-3"
                >
                  Launch →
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
                  Launch Hubs
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  Give you full access to every technology, customized for what
                  matters to you
                </p>
                <a
                  href="/hub"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-6 sm:py-3"
                >
                  Launch →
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
                  Launch Technologies
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  Advanced solutions, intelligently designed and always ready to
                  serve your needs.
                </p>
                <a
                  href="/tech"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-6 sm:py-3"
                >
                  Launch →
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
                Supported Platforms
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
