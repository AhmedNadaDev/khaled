"use client";
import { Gem, Palette, ShoppingCart, Store } from "lucide-react";
import { useState } from "react";

interface VisualizationTechIndustriesSectionProps {
  dict?: {
    visualization?: {
      industries?: {
        title?: string;
        subtitle?: string;
        ctaButton?: string;
        items?: Array<{
          title?: string;
          description?: string;
        }>;
      };
    };
    [key: string]: unknown;
  };
  locale?: string;
}

export default function VisualizationTechIndustriesSection({
  dict,
  locale,
}: VisualizationTechIndustriesSectionProps) {
  const [activeCard, setActiveCard] = useState(0);

  // Default industries data - dengan glow effect berwarna-warni
  const defaultIndustries = [
    {
      id: 0,
      title: locale === "en" ? "Product Brands" : "ماركات المنتجات",
      icon: Palette,
      description:
        "Allow your customers to virtually visualize a wide range of makeup products, including lipsticks, foundations, eyeshadows, and more, in real time, giving them a fully immersive and interactive experience that helps them visualize their complete look before making a purchase",
      image: "/images/gate/visualization/Image copy.png",
      glowColor: "#fb5de9",
    },
    {
      id: 1,
      title:
        locale === "en" ? "Jewelry & Accessories" : "المجوهرات والإكسسوارات",
      icon: Gem,
      description:
        "Allow your customers to virtually visualize rings, necklaces, earrings, and watches in real time. Give them the confidence to find their perfect match, visualize how items complement their style, and explore combinations",
      image: "/images/gate/visualization/Features section (4).png",
      glowColor: "#62B5D1",
    },
    {
      id: 2,
      title: "E-Commerce Platforms",
      icon: ShoppingCart,
      description:
        "Integrate virtual visualization across a wide range of product categories, letting shoppers see exactly how jewelry and accessories will look or fit before adding them to their cart. Enhance online shopping with an interactive, realistic experience.",
      image: "/images/gate/visualization/Image copy 2.png",
      glowColor: "#7CF79D",
    },
    {
      id: 3,
      title: "Smart Retail & Showrooms",
      icon: Store,
      description:
        "Upgrade physical shopping experiences with 3D-powered displays on in-store screens or mobile apps. Bridge the gap between digital and physical retail by reducing floor inventory and showcasing more products digitally, freeing up physical space. and creating a personalized shopping journey that increases engagement and sales.",
      image: "/images/gate/visualization/Image copy 3.png",
      glowColor: "#F7EC6F",
    },
  ];

  // Use dictionary data if available, otherwise use default
  const industries = dict.gates.visualization.industries.items.map(
    (item, index) => ({
      ...defaultIndustries[index],
      title: item.title || defaultIndustries[index].title,
      description: item.description || defaultIndustries[index].description,
    }),
  );

  return (
    <section className="boxed-section bg-black">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-oxanium text-vto-text-light mb-6 text-4xl font-semibold tracking-tight">
            Industries We <span className="text-[#fb5de9]">Serve</span>
          </h2>
          <p className="font-montserrat text-vto-text-muted max-w-9xl mx-auto text-xl text-[#ececedd1]">
            {dict.gates.visualization.industries.subtitle}
          </p>
        </div>

        {/* Industry Cards */}
        <div className="flex flex-col gap-6 lg:flex-row">
          {industries.map((industry, index) => {
            const Icon = industry.icon as React.ComponentType<
              React.SVGProps<SVGSVGElement>
            >;
            const isActive = activeCard === index;

            return (
              <div
                key={industry.id}
                className={`relative cursor-pointer overflow-hidden rounded-xl border border-white/20 bg-black/20 backdrop-blur-sm transition-all duration-500 ${
                  isActive
                    ? "w-[762px] flex-[3] lg:h-[600px]"
                    : "hover:border-white/20/80 w-36 lg:h-[600px]"
                }`}
                onClick={() => setActiveCard(index)}
              >
                <div className="relative flex h-full flex-col justify-between p-8 lg:p-12">
                  {/* Title */}
                  <div
                    className={`${!isActive && "lg:absolute lg:top-[60%] lg:left-8 lg:origin-left lg:-rotate-90 lg:transform"}`}
                  >
                    <h3 className="font-oxanium text-vto-text-light text-2xl font-semibold whitespace-nowrap">
                      {industry.title}
                    </h3>
                  </div>

                  {/* Active Card Content */}
                  {isActive && (
                    <div className="flex flex-1 flex-col justify-between pt-8">
                      {/* Image and Description */}
                      <div className="flex flex-col items-start gap-8 lg:flex-row">
                        <div className="flex-1 lg:w-1/2">
                          <img
                            src={industry.image}
                            alt={industry.title}
                            className="h-full w-full rounded-lg object-cover opacity-80 lg:h-[300px]"
                          />
                        </div>
                        <div className="flex-1 lg:w-1/2">
                          <p className="font-montserrat text-vto-text-light text-center text-sm leading-relaxed sm:text-lg lg:text-start">
                            {industry.description}
                          </p>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <div className="mt-6 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-black/30 backdrop-blur-sm transition-all duration-300 hover:border-white/50">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <button className="font-montserrat text-base font-bold text-white transition-colors duration-300 hover:text-white/80">
                          {dict.gates.visualization.industries.ctaButton}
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
