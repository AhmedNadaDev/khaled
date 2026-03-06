import { MessageCircleHeart } from "lucide-react";

interface AIPoweredAssistantFeaturesSectionProps {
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

export default function AIPoweredAssistantFeaturesSection({
  dict,
  locale,
}: AIPoweredAssistantFeaturesSectionProps) {
  const isRTL = locale === "ar";
  const featuresData = [
    {
      title: "Voice & Text Interaction",
      description:
        " Let users search, ask questions, and navigate via voice or chat, no typing required.",
    },
    {
      title: "Smart Personalization",
      description:
        "Adapt recommendations based on user data, trends, and real-time behavior.",
    },
    {
      title: "Multi-Platform SDKs",
      description:
        "Integrate seamlessly into web, iOS, and Android apps with developer-friendly tools.",
    },
    {
      title: "E-Commerce Sync",
      description:
        "Connect to your product catalog, CRM, and checkout for end-to-end AI assistance.",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Track engagement, queries, and conversion paths to refine strategies.",
    },
  ];

  const iconColor = "#05C76C";

  const glowColors = [
    "#05C76C",
    "#05C76C",
    "#05C76C",
    "#05C76C",
    "#05C76C",
    "#05C76C",
  ];

  const features = featuresData.map((item, index) => ({
    icon: MessageCircleHeart,
    title: item.title,
    description: item.description,
    iconColor: iconColor,
    glowColor: glowColors[index] ?? glowColors[0],
  }));

  return (
    <section className="bg-black px-4 py-20 text-white lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-oxanium text-vto-text-light mb-6 text-center text-4xl font-bold tracking-tight">
            Key <span className="text-[#1DE483]">Features</span>
          </h2>
          <p className="font-montserrat text-vto-text-secondary mx-auto max-w-4xl text-center text-xl">
            {locale === "en"
              ? "Unlock AI-driven experiences that feel human, intuitive, and effortless."
              : "أطلق العنان لتجارب مدعومة بالذكاء الاصطناعي تبدو إنسانية وبديهية وسلسة."}
          </p>
        </div>

        {/* Features Grid */}
        <div className="flex flex-wrap items-center justify-center gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="relative overflow-hidden">
                {/* Gradient border wrapper */}
                <div
                  className="rounded-[13px] p-px"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(5,199,108,0.6) 0%, rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.05) 60%, rgba(5,199,108,0.4) 100%)",
                  }}
                >
                  <div className="relative flex min-h-65 max-w-[380px] min-w-[320px] flex-col items-center justify-center rounded-[12px] bg-black px-7 py-6 text-center backdrop-blur-sm transition-all duration-300">
                    {/* Icon */}
                    <div className="mb-6 flex justify-center">
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-black/20">
                        {/* Blurred background icon */}
                        <Icon
                          className="absolute h-6 w-6 blur-sm"
                          style={{ color: feature.iconColor, opacity: 0.5 }}
                        />
                        {/* Sharp foreground icon */}
                        <Icon
                          className="relative z-10 h-6 w-6"
                          style={{ color: feature.iconColor }}
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4 text-center">
                      <h3 className="font-montserrat text-vto-text-light text-center text-xl font-semibold">
                        {feature.title}
                      </h3>
                      <p className="font-montserrat text-vto-text-secondary text-center text-base leading-relaxed font-normal text-[#F0F1F1]">
                        {feature.description}
                      </p>
                    </div>

                    {/* Bottom glow line */}
                    <div
                      className="absolute right-6 -bottom-0.75 left-6 h-px"
                      style={{
                        backgroundColor: feature.glowColor,
                        boxShadow: `0 0 6px 4px ${feature.glowColor}`,
                        backdropFilter: "blur(80px)",
                      }}
                    />

                    {/* Bottom inner glow */}
                    <div
                      className="pointer-events-none absolute right-6 bottom-0 left-6 h-28 blur-[60px]"
                      style={{
                        background: `radial-gradient(ellipse 80% 60% at 50% 100%, #05C76C, transparent)`,
                        opacity: 1,
                      }}
                    />

                    {/* Outer bottom glow */}
                    <div
                      className="pointer-events-none absolute -bottom-8 left-1/2 h-20 w-[120%] -translate-x-1/2 blur-[80px]"
                      style={{
                        backgroundColor: feature.glowColor,
                        opacity: 0.2,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
