"use client";
import { Bot, Building, Headphones, ShoppingCart } from "lucide-react";
import { useState } from "react";

export default function AIAssistantIndustriesSection({ dict, locale }: { dict?: any; locale?: string }) {
  const [activeCard, setActiveCard] = useState(0);
  const isRTL = locale === 'ar';

  console.log("AIAssistantIndustriesSection loaded with new images");

  // Use translations or fallback to original text
  const translatedIndustries = dict?.aiAssistant?.industries?.items || [];
  const fallbackIndustries = [
    {
      title: "Beauty & Cosmetics",
      icon: ShoppingCart,
      description: "Provides customers with personalized advice on makeup and skincare, reducing selection errors and returns.",
      image: "/images/gate/ai-assistant/Image copy 2.png",
      glowColor: "#19c974"
    },
    {
      title: "Jewelry & Accessories",
      icon: Headphones,
      description: "Helps shoppers choose the perfect pieces by offering virtual recommendations, product try-ons, and answering inquiries about sizes and materials",
      image: "/images/gate/ai-assistant/Image copy 3.png",
      glowColor: "#62B5D1"
    },
    {
      title: "E-Commerce Platforms",
      icon: Building,
      description: "Supports customers with inquiries, suggests suitable products, and facilitates purchases, enhancing confidence and reducing returns.",
      image: "/images/gate/ai-assistant/Image copy.png",
      glowColor: "#7CF79D"
    },
    {
      title: "Retail & Department Stores",
      icon: Bot,
      description: "Delivers virtual experiences on in-store screens, smart kiosks, or mobile apps, creating a seamless bridge between physical and digital shopping.",
      image: "/images/gate/ai-assistant/Image.png",
      glowColor: "#F7EC6F"
    }
  ];

  // Merge translations with fallback, ensuring we have all required properties
  const industries = translatedIndustries.length > 0
    ? translatedIndustries.map((industry: any, index: number) => ({
        ...industry,
        icon: industry.icon || fallbackIndustries[index]?.icon || ShoppingCart,
        image: fallbackIndustries[index]?.image || "/images/gate/vto/1.png", // Always use fallback image
        glowColor: fallbackIndustries[index]?.glowColor || "#19c974" // Always use fallback glow color (colorful)
      }))
    : fallbackIndustries;

  return (
    <section className="py-20 boxed-section bg-black">
      <div>
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="font-oxanium font-semibold text-4xl text-white mb-6 tracking-tight text-center"
            dangerouslySetInnerHTML={{
              __html: dict?.aiAssistant?.industries?.title ?? 'Industries We <span class="text-[#19c974]">Serve</span>'
            }}
          />
          <p className="font-montserrat text-xl text-white/80 max-w-5xl mx-auto text-center">
            {dict?.aiAssistant?.industries?.subtitle || "AI Assistant Gate is adaptable across multiple industries, helping businesses deliver intelligent, automated experiences"}
          </p>
        </div>

        {/* Industry Cards */}
        <div className="flex flex-col lg:flex-row gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            const isActive = activeCard === index;

            return (
              <div
                key={index}
                className={`relative border border-green-400/20 overflow-hidden rounded-xl bg-black/20 backdrop-blur-sm transition-all duration-500 cursor-pointer ${
                  isActive
                    ? 'flex-[3] lg:h-[600px]'
                    : 'flex-1 lg:h-[600px] hover:border-green-400/30'
                }`}
                onClick={() => setActiveCard(index)}
              >
                <div className="h-full p-8 lg:p-12 flex flex-col justify-between relative">
                  {/* Title */}
                  <div className={`${!isActive && 'lg:absolute lg:left-8 lg:top-[60%] lg:transform lg:-rotate-90 lg:origin-left'}`}>
                    <h3 className={`font-oxanium font-semibold text-2xl text-white whitespace-nowrap text-start`}>
                      {industry.title}
                    </h3>
                  </div>

                  {/* Active Card Content */}
                  {isActive && (
                    <div className="flex-1 flex flex-col justify-between pt-8">
                      {/* Image and Description */}
                      <div className="flex flex-col lg:flex-row gap-8 items-start">
                        <div className="flex-1 lg:w-1/2">
                          <img
                            src={industry.image}
                            alt={industry.title}
                            className="w-full h-full lg:h-[300px] object-cover rounded-lg opacity-80"
                          />
                        </div>
                        <div className="flex-1 lg:w-1/2">
                          <p className={`font-montserrat text-white leading-relaxed text-sm sm:text-base text-center lg:text-start`}>
                            {industry.description}
                          </p>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <div className="flex items-center gap-4 mt-6">
                        <div className="w-12 h-12 rounded-xl border border-[#19c974]/30 bg-[#19c974]/10 backdrop-blur-sm flex items-center justify-center hover:border-[#19c974]/50 transition-all duration-300">
                          <Icon className="w-5 h-5 text-[#19c974]" />
                        </div>
                        <button className="text-[#19c974] font-montserrat font-bold text-base hover:text-[#19c974]/80 transition-colors duration-300">
                          Start my business now
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Glow Effect */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-3 blur-xl opacity-40"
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
