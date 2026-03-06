import { MessageCircleHeart } from "lucide-react";

interface AIAssistantClientPageProps {
  dict: {
    aiAssistant?: {
      hero?: {
        gateName?: string;
        title?: string;
        description?: string;
      };
      demo?: {
        whatIsTitle?: string;
        whatIsDescription?: string;
        solutionsTitle?: string;
        productVisualizationSuite?: {
          title?: string;
          description?: string;
        };
        threeDView?: {
          title?: string;
          description?: string;
        };
        spinView?: {
          title?: string;
          description?: string;
        };
      };
      features?: {
        title?: string;
        subtitle?: string;
        items?: Array<{
          title?: string;
          description?: string;
        }>;
      };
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
  locale: string;
}

export default function AIAssistantFeaturesSection({
  dict,
  locale,
}: {
  dict?: any;
  locale?: string;
}) {
  const isRTL = locale === "ar";

  // Use translations or fallback to original text
  const translatedFeatures = dict?.aiAssistant?.features?.items || [];
  const fallbackFeatures = [
    {
      title: "Voice & Text Interaction",
      description:
        "Let users search, ask questions, and navigate via voice or chat, no typing required",
      iconColor: "#10B981",
    },
    {
      title: "Smart Personalization",
      description:
        "Adapt recommendations based on user data, trends, and real-time behavior",
      iconColor: "#10B981",
    },
    {
      title: "Multi-Platform SDKs",
      description:
        "Integrate seamlessly into web, iOS, and Android apps with developer-friendly tools",
      iconColor: "#10B981",
    },
    {
      title: "E-Commerce Sync",
      description:
        "Connect to your product catalog, CRM, and checkout for end-to-end AI assistance",
      iconColor: "#10B981",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Track engagement, queries, and conversion paths to refine strategies",
      iconColor: "#10B981",
    },
  ];

  // Merge translations with fallback, ensuring we always have the icon component
  const features =
    translatedFeatures.length > 0
      ? translatedFeatures.map((feature: any, index: number) => ({
          ...feature,
          icon: MessageCircleHeart, // Always use the React component
          iconColor: feature.iconColor || "#10B981",
        }))
      : fallbackFeatures;

  return (
    <section className="boxed-section bg-black py-20">
      <div>
        {/* Header */}
        <div className="mb-16 text-center">
          <h2
            className="font-oxanium mb-6 text-center text-4xl font-semibold tracking-tight text-white"
            dangerouslySetInnerHTML={{
              __html:
                dict?.aiAssistant?.features?.title ??
                'Key <span class="text-[#19c974]">Features</span>',
            }}
          />
          <p className="font-montserrat mx-auto max-w-4xl text-center text-xl text-white/80">
            {dict?.aiAssistant?.features?.subtitle ||
              "Unlock AI-driven experiences that feel human, intuitive, and effortless."}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {/* Top row - 3 cards */}
          <div className="mb-8 grid grid-cols-1 gap-8 md:col-span-2 md:grid-cols-2 lg:col-span-3 lg:grid-cols-3 lg:gap-16">
            {features.slice(0, 3).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="relative overflow-hidden">
                  <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-green-400/20 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-green-400/30">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/10">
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
                    <div className="flex-1 space-y-4">
                      <h3 className="font-montserrat text-center text-xl font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="font-montserrat text-center leading-relaxed text-white/80">
                        {feature.description}
                      </p>
                    </div>

                    {/* Gradient Glow Effect */}
                    <div className="mt-6 h-3 bg-gradient-to-r from-green-400 to-green-600 opacity-40 blur-xl"></div>
                  </div>

                  {/* Bottom accent glow */}
                  <div
                    className="absolute -bottom-1 left-1/2 h-2 w-4/5 -translate-x-1/2 transform opacity-30 blur-md"
                    style={{ backgroundColor: feature.iconColor }}
                  ></div>
                </div>
              );
            })}
          </div>

          {/* Bottom row - 2 cards centered */}
          <div className="flex justify-center md:col-span-2 lg:col-span-3">
            <div className="grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
              {features.slice(3, 5).map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index + 3} className="relative overflow-hidden">
                    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-green-400/20 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-green-400/30">
                      {/* Icon */}
                      <div className="mb-6">
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/10">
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
                      <div className="flex-1 space-y-4">
                        <h3 className="font-montserrat text-center text-xl font-semibold text-white">
                          {feature.title}
                        </h3>
                        <p className="font-montserrat text-center leading-relaxed text-white/80">
                          {feature.description}
                        </p>
                      </div>
                      {/* Gradient Glow Effect */}
                      <div className="mt-6 h-3 bg-gradient-to-r from-green-400 to-green-600 opacity-40 blur-xl"></div>
                    </div>

                    {/* Bottom accent glow */}
                    <div
                      className="absolute -bottom-1 left-1/2 h-2 w-4/5 -translate-x-1/2 transform opacity-30 blur-md"
                      style={{ backgroundColor: feature.iconColor }}
                    ></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
