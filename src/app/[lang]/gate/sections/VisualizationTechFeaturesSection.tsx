import { MessageCircleHeart } from "lucide-react";
import React from "react";

interface VisualizationTechFeaturesSectionProps {
  dict?: {
    gates?: {
      visualization?: {
        features?: {
          title?: string;
          subtitle?: string;
          items?: Array<{
            title?: string;
            description?: string;
          }>;
        };
      };
    };
    [key: string]: unknown;
  };
  locale?: string;
}

export default function VisualizationTechFeaturesSection({
  dict,
  locale,
}: VisualizationTechFeaturesSectionProps) {
  const isRTL = locale === "ar";

  // 1. Content Data
  const featuresData = dict?.gates?.visualization?.features?.items ?? [
    {
      title: "Full Exploration",
      description:
        "Explore products in 3D with lifelike lighting, textures, and movement for an ultimate lifelike experience.",
    },
    {
      title: "Cross-Platform",
      description:
        "Can be integrated across websites & apps ensuring consistent, interactive experiences. ",
    },
    {
      title: "Easy Integration",
      description:
        "Deliver ultra-realistic product finishes, and effects that mimic how they'd look in real life",
    },
    {
      title: "Customizable Interface",
      description:
        "White-label design that adapts to your brand identity for a seamless experience.",
    },
    {
      title: "Responsive Design",
      description:
        "Optimized across mobile, desktop, and apps, ensuring smooth performance everywhere.",
    },
    {
      title: "Privacy Compliant",
      description:
        "GDPR / CCPA compliant with secure data handling for safe interactions.",
    },
  ];

  // 2. Color Data
  // Using the primary pink from your second component
  const baseColor = "#FF00C0";

  // Array of pink/magenta colors for each card
  const glowColors = [
    "#FF00C0",
    "#FF00C0",
    "#FF00C0",
    "#FF00C0",
    "#FD18EA",
    "#FD18EA",
  ];

  const features = featuresData.map((item, index) => ({
    icon: MessageCircleHeart, // Keeping the icon as requested
    title: item.title,
    description: item.description,
    color: glowColors[index] ?? baseColor,
  }));

  return (
    <section className="bg-black/10 px-4 py-20 lg:px-20">
      {/* 3. Animation Styles (Ported from First Component) */}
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

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="font-oxanium text-vto-text-light mb-3 sm:mb-6 text-center text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Key <span className="text-[#FF3EE7]">Features</span>
          </h2>
          <p className="font-montserrat text-vto-text-secondary mx-auto max-w-4xl text-center text-base sm:text-xl text-[#F0F1F1]">
            {dict?.gates?.visualization?.features?.subtitle ??
              "Explore our powerful features designed to enhance your experience"}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group relative flex flex-col items-center overflow-hidden rounded-[16px] border bg-black/10 backdrop-blur-sm transition-all duration-300"
                style={{
                  width: "100%",
                  minHeight: "218px",
                  padding: "20px 16px 0px",
                  // Replaced the borderBottom logic with the inset box-shadow from component 1
                  boxShadow: `inset 0 1px 0 0 rgba(255, 255, 255, 0.05), inset 0 -2px 0 0 ${feature.color}`,
                  borderColor: "rgba(255, 255, 255, 0.05)",
                }}
              >
                {/* Hover Border Effect */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-[16px] border border-transparent transition-colors duration-300 group-hover:border-[var(--hover-color)]"
                  style={{ "--hover-color": `${feature.color}4D` } as any}
                ></div>

                {/* Top ambient glow */}
                <div
                  className="absolute top-0 left-1/2 h-20 w-20 -translate-x-1/2 transform rounded-full opacity-0 blur-[30px] transition-opacity duration-300 group-hover:opacity-20"
                  style={{ backgroundColor: feature.color }}
                ></div>

                {/* ICON CONTAINER */}
                <div className="relative mb-5 flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  {/* Pulsing Background Glow Icon */}
                  <div
                    className="animate-on-off absolute h-8 w-8 blur-[8px]"
                    style={{ animationDelay: `${index * 0.4}s` }}
                  >
                    <Icon
                      className="h-full w-full object-contain"
                      style={{
                        color: feature.color,
                        filter: `drop-shadow(0 0 4px ${feature.color})`,
                      }}
                    />
                  </div>

                  {/* Foreground Sharp Icon */}
                  <div
                    className="animate-on-off relative z-10 h-8 w-8 drop-shadow-lg"
                    style={{ animationDelay: `${index * 0.4}s` }}
                  >
                    <Icon
                      className="h-full w-full object-contain"
                      style={{
                        color: feature.color,
                        filter: `drop-shadow(0 0 0 ${feature.color})`,
                      }}
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                  <h3
                    className="font-montserrat font-semibold text-white"
                    style={{
                      fontSize: "20px",
                      lineHeight: "30px",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="font-montserrat pb-6 font-normal text-[#F0F1F1]"
                    style={{
                      fontSize: "16px",
                      lineHeight: "24px",
                    }}
                  >
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Blur Line */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 transform"
                  style={{
                    width: "140%",
                    height: "12px",
                    background: feature.color,
                    filter: "blur(20px)",
                    opacity: 1,
                  }}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
