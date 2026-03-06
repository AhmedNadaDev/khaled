"use client";

import { useEffect, useState } from "react";

import { ExploreButton } from "@/components/button/explore-button";
import Link from "next/link";

interface AITechSmartSolutionsSectionProps {
  dict?: any;
  locale?: string;
}

export default function AITechSmartSolutionsSection({
  dict,
  locale,
}: AITechSmartSolutionsSectionProps) {
  const isRTL = locale === "ar";
  const [currentSlide, setCurrentSlide] = useState(0);
  const solutionsData = dict?.aiTech?.smartSolutions?.items ?? [
    {
      title: "Skin Hub",
      description:
        "Smart skin analysis tools that help users get personalized skincare recommendations, with skin scanning, flaw detection, and simulation of skin improvement when using different products.",
      image: "/images/frame-ai-tech.png",
      link: "/hub/skin",
      hasImage: true,
    },
    {
      title: "Face Hub",
      description:
        "Smart facial analysis tools to provide makeup, accessory, perfumes and curated looks suggestions perfectly matched to each face's solutions, for a personalized and distinctive shopping experience.",
      image: "/images/ai-tech-2.png",
      link: "/hub/face",
      hasImage: false,
    },
    {
      title: "Luxe Look Hub",
      description:
        "A style match system to explore, find, try, and shop for single items or complete looks, and discover looks what inspires your customers.",
      image: "/images/ai-tech-3.png",
      link: "/hub/luxe-look",
      hasImage: false,
    },
  ];

  const solutions = solutionsData.map((item, index) => ({
    id: index + 1,
    title: item.title,
    description: item.description,
    image: item.image,
    link: item.link,
    hasImage: item.hasImage,
  }));
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % solutions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [solutions.length]);

  return (
    <section className="boxed-section bg-[#000f0f] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center lg:mb-16">
          <h2 className="font-oxanium text-3xl leading-tight font-semibold text-[#FAFAFA] lg:text-4xl">
            Smart <span className="text-[#14B8A6]">Solutions</span> We Provide
          </h2>
          <p className="font-montserrat mx-auto max-w-3xl text-lg font-medium text-gray-400 lg:text-xl">
            {dict?.aiTech?.smartSolutions?.subtitle ??
              "Discover intelligent tools for a personalized and unique shopping experience for every user."}
          </p>
        </div>
        {/* Desktop View */}
        {/* Solutions Grid */}
        <div className="hidden grid-cols-1 gap-6 sm:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {solutions.map((solution) => (
            <div
              key={solution.id}
              className="group relative rounded-2xl border-2 p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[#1be4d0]/20"
              style={{
                backgroundColor: "#0b4e48",
                borderColor: "#1be4d0",
              }}
            >
              {/* Image/Placeholder */}
              <div className="mb-6 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-900">
                {solution.hasImage ? (
                  <img
                    src={solution.image || ""}
                    alt={solution.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="relative h-20 w-20">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-80"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-white">U</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="justify-items-center space-y-4 text-center">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-oxanium text-xl font-bold text-white lg:text-2xl">
                    {solution.title}
                  </h3>
                  {/* <Link
                    href={solution.link}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300"
                    style={{
                      backgroundColor: "#1be4d0",
                      color: "#0b4e48",
                    }}
                  >
                    → {dict?.aiTech?.smartSolutions?.buttonText ?? "Explore"}
                  </Link> */}
                  <ExploreButton />
                </div>
                <p className="font-montserrat text-sm leading-relaxed text-gray-300">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Desktop View */}
        {/* Mobile View */}
        <div className="mx-auto max-w-6xl sm:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(${locale === "ar" ? `${currentSlide * 100}` : `-${currentSlide * 100}`}%)`,
              }}
            >
              {solutions.map((solution: any, index: number) => (
                <div
                  key={index}
                  className="group relative w-full flex-shrink-0 self-center rounded-2xl border-2 p-6 text-center transition-all duration-300 hover:shadow-lg hover:shadow-[#1be4d0]/20"
                  style={{
                    backgroundColor: "#0b4e48",
                    borderColor: "#1be4d0",
                  }}
                >
                  {/* Image/Placeholder */}
                  <div className="mb-6 flex aspect-square max-h-1/2! items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-900">
                    {solution.hasImage ? (
                      <img
                        src={solution.image || ""}
                        alt={solution.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="relative h-20 w-20">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-80"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-3xl font-bold text-white">
                            U
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="justify-items-center space-y-4 text-center">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-oxanium text-3xl font-bold text-white">
                        {solution.title}
                      </h3>
                      {/* <Link
                    href={solution.link}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300"
                    style={{
                      backgroundColor: "#1be4d0",
                      color: "#0b4e48",
                    }}
                  >
                    → {dict?.aiTech?.smartSolutions?.buttonText ?? "Explore"}
                  </Link> */}
                      <ExploreButton />
                    </div>
                    <p className="font-montserrat text-lg leading-relaxed text-gray-300">
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {solutions.map((_: any, index: number) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentSlide ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
        {/* Mobile View */}
      </div>
    </section>
  );
}
