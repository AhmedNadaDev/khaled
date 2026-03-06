"use client";

import {
  ArrowRight,
  Brain,
  Building,
  Car,
  CheckCircle,
  Code,
  Eye,
  GraduationCap,
  Heart,
  Layers,
  Palette,
  Play,
  Rocket,
  Shield,
  ShoppingCart,
  Target,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";

import BackgroundLayout from "@/components/container/background-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/templates/footer";
import Image from "next/image";
import Link from "next/link";

export default function TechnologiesPage() {
  const coreTechnologies = [
    {
      title: "Artificial Intelligence",
      description: "Advanced AI solutions and machine learning models",
      icon: Brain,
      color: "text-blue-400",
    },
    {
      title: "Augmented Reality",
      description: "Immersive AR experiences and applications",
      icon: Eye,
      color: "text-green-400",
    },
    {
      title: "Virtual Reality",
      description: "Cutting-edge VR solutions and experiences",
      icon: Eye,
      color: "text-purple-400",
    },
  ];

  const features = [
    {
      number: "01",
      title: "Custom Architecture",
      description:
        "Built around your specific business workflows and technology stack.",
      icon: Code,
      color: "text-blue-400",
    },
    {
      number: "02",
      title: "High Performance",
      description:
        "Built to deliver speed, reliability, and scalability, so your applications perform flawlessly.",
      icon: Zap,
      color: "text-green-400",
    },
    {
      number: "03",
      title: "API-First Approach",
      description:
        "Seamlessly connect with mobile apps, web platforms, and third-party services.",
      icon: Layers,
      color: "text-purple-400",
    },
    {
      number: "04",
      title: "Future-Ready Scalability",
      description:
        "Handle growth without worrying about downtime or slow performance.",
      icon: TrendingUp,
      color: "text-pink-400",
    },
  ];

  const industries = [
    {
      title: "Healthcare",
      icon: Heart,
      color: "text-red-400",
    },
    {
      title: "Education",
      icon: GraduationCap,
      color: "text-blue-400",
    },
    {
      title: "E-commerce",
      icon: ShoppingCart,
      color: "text-green-400",
    },
    {
      title: "Automotive",
      icon: Car,
      color: "text-yellow-400",
    },
    {
      title: "Real Estate",
      icon: Building,
      color: "text-purple-400",
    },
  ];

  const developmentSteps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "Define goals, features, and target audience.",
      icon: Target,
    },
    {
      number: "02",
      title: "Design & Prototyping",
      description: "Craft an interactive blueprint of the application.",
      icon: Palette,
    },
    {
      number: "03",
      title: "Development",
      description: "Build with best-in-class frameworks and coding standards.",
      icon: Code,
    },
    {
      number: "04",
      title: "Testing & Quality Assurance",
      description: "Ensure smooth functionality and bug-free performance.",
      icon: Wrench,
    },
    {
      number: "05",
      title: "Deployment",
      description: "Launch on app stores, marketplaces, or internal systems.",
      icon: Rocket,
    },
    {
      number: "06",
      title: "Support & Enhancement",
      description: "Keep your app secure, updated, and competitive.",
      icon: Shield,
    },
  ];

  return (
    <BackgroundLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white">
        {/* Hero Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center gap-12 lg:flex-row">
              <div className="flex-1 space-y-8">
                <h1 className="text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-6xl">
                  Turn Your Vision into Reality with{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    NextGeneration Innovation
                  </span>
                </h1>
                <p className="text-xl leading-relaxed text-white/80 sm:text-2xl">
                  At NovaGates, we specialize in creating custom-built AI, AR,
                  VR, and VR solutions tailored to your unique goals. From
                  concept to launch, our team transforms ideas into powerful,
                  future-proof technologies that set you apart in your industry.
                </p>
                <Button
                  size="lg"
                  className="border border-blue-400/50 bg-slate-800 px-8 py-4 text-lg text-white transition-all duration-300 hover:border-blue-400 hover:bg-slate-700"
                >
                  Start My App Project
                </Button>
              </div>
              <div className="flex-1">
                <div className="relative h-96 w-full overflow-hidden rounded-lg bg-gradient-to-b from-slate-800 to-slate-900">
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    ></div>
                  </div>

                  {/* VR Headset Image Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Woman's face silhouette */}
                      <div className="relative h-48 w-48 overflow-hidden rounded-full bg-gradient-to-br from-slate-300 to-slate-400">
                        {/* VR Headset */}
                        <div className="absolute top-8 left-1/2 h-24 w-40 -translate-x-1/2 transform rounded-lg bg-slate-800">
                          {/* Left lens (blue glow) */}
                          <div className="absolute top-2 left-2 h-16 w-16 rounded-full bg-blue-500 opacity-80 shadow-lg shadow-blue-500/50"></div>
                          {/* Right lens (pink glow) */}
                          <div className="absolute top-2 right-2 h-16 w-16 rounded-full bg-pink-500 opacity-80 shadow-lg shadow-pink-500/50"></div>
                          {/* Side elements */}
                          <div className="absolute top-4 -left-2 h-4 w-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></div>
                          <div className="absolute top-4 -right-2 h-4 w-4 rounded-full bg-pink-500 shadow-lg shadow-pink-500/50"></div>
                        </div>

                        {/* Lighting effects */}
                        <div className="absolute inset-0">
                          <div className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-blue-500/30 to-transparent"></div>
                          <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-pink-500/30 to-transparent"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Technology Areas Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                Our Core Technology Areas
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {coreTechnologies.map((tech, index) => (
                <div key={index} className="space-y-4 text-center">
                  <div className="mx-auto flex h-48 w-64 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-b from-slate-700/50 to-slate-800/50">
                    <div className="text-center">
                      <tech.icon className="mx-auto mb-4 h-16 w-16 text-white/40" />
                      <p className="text-sm text-white/60">
                        Technology Preview
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-2xl font-bold text-white">
                      {tech.title}
                    </h3>
                    <p className="text-white/80">{tech.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-slate-800/30 px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                Our Core Technology Areas
              </h2>
            </div>

            <div className="flex flex-col items-center gap-12 lg:flex-row">
              <div className="flex-1 space-y-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-500">
                      <span className="text-lg font-bold text-white">
                        {feature.number}
                      </span>
                    </div>
                    <div>
                      <h3 className="mb-2 text-2xl font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="leading-relaxed text-white/80">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex h-32 w-full items-center justify-center rounded-lg border border-white/10 bg-slate-700/50">
                    <p className="text-sm text-white/60">Preview 1</p>
                  </div>
                  <div className="flex h-32 w-full items-center justify-center rounded-lg border border-white/10 bg-slate-700/50">
                    <p className="text-sm text-white/60">Preview 2</p>
                  </div>
                  <div className="col-span-2 flex h-32 w-full items-center justify-center rounded-lg border border-white/10 bg-slate-700/50">
                    <p className="text-sm text-white/60">Preview 3</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries We Serve Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                Industries We Serve
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="flex h-32 w-48 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-b from-slate-700/50 to-slate-800/50"
                >
                  <div className="text-center">
                    <industry.icon className="mx-auto mb-2 h-8 w-8 text-white/40" />
                    <p className="text-sm text-white/80">{industry.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Lifecycle Section */}
        <section className="bg-slate-800/30 px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                Application Development Lifecycle
              </h2>
            </div>

            <div className="relative">
              {/* Central Circle */}
              <div className="absolute top-1/2 left-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 transform items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20">
                  <div className="h-16 w-16 rounded-full bg-white/30"></div>
                </div>
              </div>

              {/* Development Steps */}
              <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
                {developmentSteps.map((step, index) => (
                  <div key={index} className="space-y-4 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-500">
                      <span className="text-xl font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="text-sm text-white/80">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
              Let's Build Your Application Today
            </h2>
            <p className="mb-8 text-xl leading-relaxed text-white/80">
              From concept to launch, we're ready to turn your vision into a
              fully functional app
            </p>
            <Button
              size="lg"
              className="border border-white/20 bg-slate-800 px-12 py-4 text-lg text-white hover:bg-slate-700"
            >
              Start My App Project
            </Button>
          </div>
        </section>

        <Footer />
      </div>
    </BackgroundLayout>
  );
}
