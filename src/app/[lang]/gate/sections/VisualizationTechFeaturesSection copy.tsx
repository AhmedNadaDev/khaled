import { MessageCircleHeart } from "lucide-react";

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
  const featuresData = dict?.gates?.visualization?.features?.items ?? [
    {
      title: "Full Exploration",
      description:
        "Let customers explore products through real-time camera or photo and video uploads",
    },
    {
      title: "Cross-Platform",
      description:
        "Let users mix and match multiple products in one seamless virtual session.",
    },
    {
      title: "Easy Integration",
      description:
        "Deliver ultra-realistic product finishes, and effects that mimic how they'd look in real life",
    },
    {
      title: "Customizable Interface",
      description:
        "All our VTO have a before & after feature to help customers make confident style choices with ease.",
    },
    {
      title: "Responsive Design",
      description:
        "Own the experience completely by applying your branding, with full customization.",
    },
    {
      title: "Privacy Compliant",
      description:
        "Turn digital experiences into real purchases with smooth integration into your existing store.",
    },
  ];

  const iconColor = "#FF00C0";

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
    icon: MessageCircleHeart,
    title: item.title,
    description: item.description,
    iconColor: iconColor,
    glowColor: glowColors[index] ?? glowColors[0],
  }));

  return (
    <section className="bg-black px-4 py-20 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-oxanium text-vto-text-light mb-6 text-center text-4xl font-bold tracking-tight">
            Key <span className="text-[#FF3EE7]">Features</span>
          </h2>
          <p className="font-montserrat text-vto-text-secondary mx-auto max-w-4xl text-center text-xl">
            {dict?.gates?.visualization?.features?.subtitle ??
              "Explore our powerful features designed to enhance your experience"}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="relative overflow-hidden">
                <div
                  className="relative flex min-h-[218px] flex-col items-center justify-center rounded-[12px] border border-white/20 px-4 py-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-white/30"
                  style={{ borderBottom: "#ff3ee778 solid 2px" }}
                >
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
                    <h3 className="font-montserrat text-vto-text-light text-center text-xl font-bold">
                      {feature.title}
                    </h3>
                    <p className="font-montserrat text-vto-text-secondary text-center text-[16px] leading-relaxed font-[400]">
                      {feature.description}
                    </p>
                  </div>

                  {/* Gradient Glow Effect */}
                  <div
                    className="absolute bottom-0 left-1/2 mt-6 h-3 w-72 -translate-x-1/2 transform opacity-80 blur-xl"
                    style={{ backgroundColor: feature.glowColor }}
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
