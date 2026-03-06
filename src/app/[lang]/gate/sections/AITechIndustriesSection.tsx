"use client";
import { Gem, Palette, ShoppingCart, Store, Stethoscope } from "lucide-react";
import { useState } from "react";

interface AITechIndustriesSectionProps {
  dict?: {
    aiTech?: {
      industries?: {
        title?: string;
        subtitle?: string;
        cta?: string;
        items?: Array<{
          title: string;
          description: string;
        }>;
      };
    };
  };
  locale?: string;
}

export default function AITechIndustriesSection({
  dict,
  locale,
}: AITechIndustriesSectionProps) {
  const isRTL = locale === "ar";
  const [activeCard, setActiveCard] = useState(0);

  const industriesData = dict?.aiTech?.industries?.items ?? [
    {
      title: "Beauty & Cosmetics",
      description:
        "Allow your customers to virtually visualize a wide range of makeup products, including lipsticks, foundations, eyeshadows, and more, in real time, giving them a fully immersive and interactive experience that helps them visualize their complete look before making a purchase",
    },
    {
      title: "Jewelry & Accessories",
      description:
        "Allow your customers to virtually visualize rings, necklaces, earrings, and watches in real time. Give them the confidence to find their perfect match, visualize how items complement their style, and explore combinations",
    },
    {
      title: "E-Commerce Platforms",
      description:
        "Integrate virtual visualization across a wide range of product categories, letting shoppers see exactly how jewelry and accessories will look or fit before adding them to their cart. Enhance online shopping with an interactive, realistic experience.",
    },
    {
      title: "Retail & Department Stores",
      description:
        "Bring virtual visualization experiences to in-store screens, interactive kiosks, or mobile apps. Create a seamless bridge between physical and digital shopping, allowing customers to explore, mix, and match items in real time for a fully engaging retail experience",
    },
    {
      title: "Cosmetic Clinics & Aesthetic Centers",
      description:
        "Empower cosmetic clinics and aesthetic centers with AI-powered tools that analyze skin tone, type, and concerns, while recommending the most suitable treatments. Customers can preview aesthetic outcomes virtually before booking appointments.",
    },
  ];

  const icons = [Palette, Gem, ShoppingCart, Store, Stethoscope];
  const images = [
    "/images/gate/ai-tech/Image (12).png",
    "/images/gate/ai-tech/Image (8).png",
    "/images/gate/ai-tech/Image (9).png",
    "/images/gate/ai-tech/Image (10).png",
    "/images/gate/ai-tech/Image (11).png",
  ];

  // Array warna berbeda untuk setiap card
  const glowColors = [
    "#A74F57", // Merah muda
    "#F2A44E", // Orange
    "#D2EF7C", // Hijau muda
    "#66BECA", // Cyan/Biru
    "#9B59B6", // Ungu
  ];

  const industries = industriesData.map((item, index) => ({
    id: index,
    title: item.title,
    icon: icons[index] ?? Palette,
    description: item.description,
    image: images[index] ?? "/images/gate/vto/1.png",
    glowColor: glowColors[index] ?? glowColors[0],
  }));

  return (
    <section className="bg-black px-4 py-12 sm:px-6 sm:py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="font-oxanium text-vto-text-light mb-4 text-center text-3xl font-bold tracking-tight sm:mb-6 sm:text-4xl">
            Industries We <span className="text-[#14B8A6]">Serve</span>
          </h2>
          <p className="font-montserrat text-vto-text-muted mx-auto max-w-5xl text-center text-lg sm:text-xl">
            {dict?.aiTech?.industries?.subtitle ??
              "Visualization Tech Gate is adaptable across multiple industries, helping brands deliver interactive, visualize-before-you-buy experiences"}
          </p>
        </div>

        {/* Industry Cards */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            const isActive = activeCard === index;

            return (
              <div
                key={industry.id}
                className={`relative cursor-pointer overflow-hidden rounded-xl border border-white/20 bg-black/20 backdrop-blur-sm transition-all duration-500 ${
                  isActive
                    ? "flex-[3] lg:h-[600px]"
                    : "hover:border-white/20/80 flex-1 lg:h-[600px]"
                }`}
                onClick={() => setActiveCard(index)}
              >
                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8 lg:p-12">
                  {/* Title */}
                  <div
                    className={`${!isActive && "lg:absolute lg:top-[70%] lg:left-8 lg:origin-left lg:-rotate-90 lg:transform"}`}
                  >
                    <h3
                      className={`font-oxanium text-vto-text-light text-center text-lg font-bold whitespace-nowrap sm:text-xl lg:text-start lg:text-2xl`}
                    >
                      {industry.title}
                    </h3>
                  </div>

                  {/* Active Card Content */}
                  {isActive && (
                    <div className="flex flex-1 flex-col justify-between pt-6 sm:pt-8">
                      {/* Image and Description */}
                      <div className="flex flex-col items-start gap-6 sm:gap-8 lg:flex-row">
                        <div className="w-1/2 flex-1">
                          <img
                            src={industry.image}
                            alt={industry.title}
                            className="h-full w-full rounded-lg object-cover opacity-80 lg:h-[300px]"
                          />
                        </div>
                        <div className="flex-1 lg:w-1/2">
                          <p
                            className={`font-montserrat text-vto-text-light text-center text-sm leading-relaxed sm:text-base lg:text-start`}
                          >
                            {industry.description}
                          </p>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <div
                        className={`mt-4 flex items-center justify-center gap-3 sm:mt-6 sm:gap-4 lg:justify-start`}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-black/30 backdrop-blur-sm transition-all duration-300 hover:border-white/50 sm:h-12 sm:w-12">
                          <Icon className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                        </div>
                        <button
                          className={`font-montserrat text-start text-sm font-bold text-white transition-colors duration-300 hover:text-white/80 sm:text-base`}
                        >
                          {dict?.aiTech?.industries?.cta ??
                            "Start my business now"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Glow Effect */}
                  <div
                    className="absolute bottom-0 left-1/2 h-3 w-72 -translate-x-1/2 transform opacity-80 blur-xl"
                    style={{ backgroundColor: industry.glowColor }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
