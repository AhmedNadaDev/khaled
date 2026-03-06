import { MessageCircleHeart } from "lucide-react";
import React, { useEffect, useState } from "react";

// --- Ported FeatureCard from AR Home Section ---
interface FeatureCardProps {
  icon: React.ElementType;
  color: string;
  title: string;
  description: string;
  index?: number;
}

const FeatureCard = ({
  icon: Icon,
  color,
  title,
  description,
  index = 0,
}: FeatureCardProps) => {
  return (
    <>
      <style jsx>{`
        @keyframes light-cycle {
          0%,
          100% {
            opacity: 0.8;
            filter: grayscale(100%) brightness(0.5);
            transform: scale(0.95);
          }
          50% {
            opacity: 1;
            filter: grayscale(0%) brightness(1.2);
            transform: scale(1.05);
          }
        }
        .animate-on-off {
          animation: light-cycle 3s ease-in-out infinite;
        }
      `}</style>

      <div
        className="group relative flex flex-col items-center overflow-hidden rounded-[16px] border bg-black/20 backdrop-blur-sm transition-all duration-300"
        style={{
          width: "100%",
          maxWidth: "320px",
          minHeight: "280px",
          padding: "24px 16px 24px",
          boxShadow: `inset 0 1px 0 0 rgba(255, 255, 255, 0.05), inset 0 -2px 0 0 ${color}`,
          borderColor: "rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* Hover Border Effect */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[16px] border border-transparent transition-colors duration-300 group-hover:border-[var(--hover-color)]"
          style={{ "--hover-color": `${color}4D` } as any}
        ></div>

        {/* Top Glow Spot */}
        <div
          className="absolute top-0 left-1/2 h-16 w-16 -translate-x-1/2 transform rounded-full opacity-0 blur-[20px] transition-opacity duration-300 group-hover:opacity-20"
          style={{ backgroundColor: color }}
        ></div>

        {/* Icon Container */}
        <div className="relative mb-5 flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          {Icon && (
            <div
              className="animate-on-off absolute h-8 w-8 blur-[8px]"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Icon
                className="h-full w-full object-contain"
                style={{
                  color: color,
                  filter: `drop-shadow(0 0 4px ${color})`,
                }}
              />
            </div>
          )}
          {Icon && (
            <div
              className="animate-on-off relative z-10 h-8 w-8"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Icon
                className="h-full w-full object-contain"
                style={{ color: color, filter: `drop-shadow(0 0 0 ${color})` }}
              />
            </div>
          )}
        </div>

        {/* Text Content */}
        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          <h3
            className="font-montserrat font-semibold"
            style={{ fontSize: "20px", lineHeight: "30px", color: "#FAFAFA" }}
          >
            {title}
          </h3>
          <p
            className="font-montserrat pb-6 font-normal"
            style={{ fontSize: "16px", lineHeight: "24px", color: "#F0F1F1" }}
          >
            {description}
          </p>
        </div>

        {/* Bottom Glow Strip */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 transform"
          style={{
            width: "140%",
            height: "12px",
            background: color,
            filter: "blur(20px)",
            opacity: 1,
          }}
        ></div>
      </div>
    </>
  );
};

// --- Main AI Section Component ---

interface AITechFeaturesSectionProps {
  dict?: {
    aiTech?: {
      features?: {
        title?: string;
        subtitle?: string;
        items?: Array<{
          title: string;
          description: string;
        }>;
      };
    };
  };
  locale?: string;
}

export default function AITechFeaturesSection({
  dict,
  locale,
}: AITechFeaturesSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Data Definition
  const featuresData = [
    {
      title: "Cross-Platform",
      description:
        "Runs seamlessly across Web, iOS, and Android for a consistent user experience anywhere.",
    },
    {
      title: "Instant Personalization",
      description:
        "Delivers tailored, real-time product suggestions powered by AI that adapts to user data and behavior.",
    },
    {
      title: "Beauty Analytics",
      description:
        "Unlocks deep insights into customer preferences, emerging trends, and purchase behavior.",
    },
    {
      title: "Virtual Product Try-On",
      description:
        "Brings beauty products to life with hyper-realistic AR previews, helping customers choose with confidence.",
    },
    {
      title: "Responsive Design",
      description:
        "Flexible and robust, ready to be deployed across multiple platforms and brands, without limitations.",
    },
    {
      title: "Privacy Compliant",
      description:
        "Built to meet GDPR and CCPA standards, ensuring trust, safety, and secure interactions.",
    },
  ];

  // Specific color for AI section (Teal)
  const themeColor = "#1DE4D0";

  const features = featuresData.map((item) => ({
    icon: MessageCircleHeart,
    title: item.title,
    description: item.description,
  }));
  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % features.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [features.length]);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative overflow-hidden bg-[#000f0f] px-4 py-20 lg:px-20">
      <div className="relative z-10 mx-auto max-w-[1080px]">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-oxanium text-vto-text-light mb-6 text-center text-4xl font-bold tracking-tight text-white">
            Key <span style={{ color: themeColor }}>Features</span>
          </h2>
          <p className="font-montserrat text-vto-text-secondary mx-auto text-center text-xl text-gray-300">
            {dict?.aiTech?.features?.subtitle ??
              "Tools designed to make product visualization seamless, interactive, and realistic"}
          </p>
        </div>

        {/* Features Grid */}
        <div className="hidden grid-cols-1 place-items-center gap-6 px-4 sm:px-8 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-8 lg:px-0">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              index={index}
              icon={feature.icon}
              color={themeColor}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
      {/* Mobile Slider (visible only on mobile) */}
      <div className="md:hidden">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(${locale === "en" ? `-${currentSlide * 100}` : `${currentSlide * 100}`}%)`,
            }}
          >
            {features.map((feature: any, index: number) => (
              <div
                key={index}
                className="w-full flex-shrink-0 px-4"
                style={{ minWidth: "100%" }}
              >
                <div className="flex justify-center">
                  <FeatureCard
                    key={index}
                    index={index}
                    icon={feature.icon}
                    color={themeColor}
                    title={feature.title}
                    description={feature.description}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex justify-center gap-2">
          {features.map((_: any, index: number) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="h-2 w-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor:
                  currentSlide === index ? "#4AA0F7" : "#FFFFFF40",
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* --- Requested Bulb Effect --- */}
      <div
        className="pointer-events-none absolute bottom-0 -left-16"
        style={{
          width: "600px",
          height: "400px",
          background: "#00A196",
          filter: "blur(200px)",
          opacity: 0.2,
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
    </section>
  );
}
