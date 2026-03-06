interface SuiteLinesProps {
  dict?: {
    suiteLines?: {
      title: string;
      features: Array<{
        id: number;
        title: string;
        description: string;
        color: string;
        position: string;
      }>;
    };
  };
  locale?: string;
}

export default function ProductVisualizationSuiteLines({
  dict,
  locale,
}: SuiteLinesProps) {
  const isRTL = locale === "ar";

  // Fallback data when dict is not provided
  const fallbackData = {
    title: "Why Product Visualization Works for Your Brand?",
    features: [
      {
        id: 1,
        title: "Immersive Engagement",
        description: "Exploration keeps customers interacting with products.",
        color: "#A44C58",
        position: "left",
      },
      {
        id: 2,
        title: "Faster Decisions",
        description: "Seeing products as in real-life eliminate hesitation.",
        color: "#05C76C",
        position: "right",
      },
      {
        id: 3,
        title: "Reduce Returns",
        description:
          "True-to-life visualization helps customers to choose right.",
        color: "#FFF200",
        position: "left",
      },
      {
        id: 4,
        title: "Brand Differentiation",
        description: "Highlights your brand as modern and innovative.",
        color: "#EC9F06",
        position: "right",
      },
      {
        id: 5,
        title: "Easy Integration",
        description: "Works across e-commerce platforms, apps, and websites.",
        color: "#62B5D1",
        position: "left",
      },
    ],
  };

  const data = dict?.suiteLines || fallbackData;
  const features = data.features;

  const FeatureItem = ({ feature }: { feature: (typeof features)[0] }) => {
    const isLeft = feature.position === "left";
    const color = feature.color;

    return (
      <div
        className={`relative mb-8 grid grid-cols-2 items-start pb-6 sm:mb-12 sm:pb-8 lg:mb-16 lg:grid-cols-2`}
      >
        {/* Content */}
        <div
          className={`text-center ${isLeft ? "col-start-1 justify-self-end text-end" : "col-start-2 justify-self-start"} max-w-sm`}
        >
          <div className="rounded-lg bg-transparent p-3 text-start sm:p-4 lg:p-5">
            <h3 className="font-oxanium mb-1 text-sm leading-tight font-semibold sm:font-bold text-white sm:mb-2 sm:text-xl lg:text-2xl">
              {feature.title}
            </h3>
            <p className="font-montserrat text-xs leading-relaxed sm:font-semibold text-white sm:text-base lg:text-lg">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Horizontal line to center (desktop) - placed below content */}
        <div
          className={`absolute bottom-0 h-px ${isLeft ? "right-1/2 left-0 rtl:right-0 rtl:left-1/2" : "right-0 left-1/2 rtl:right-1/2 rtl:left-0"}`}
          style={{ backgroundColor: color }}
        />
        {/* Faded extension past the dot (desktop) */}
        {/* <div className={`hidden lg:block absolute bottom-0 h-px ${isLeft ? 'left-1/2 w-24' : 'right-1/2 w-24'} opacity-30`} style={{ backgroundColor: color }} /> */}
        {/* Dot at center (desktop) */}
        <div
          className="absolute bottom-0 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{ backgroundColor: color }}
        />

        {/* Mobile: left-aligned mini timeline under content */}
        <div
          className="absolute right-auto bottom-0 left-4 h-px w-20 sm:left-6 sm:w-24 lg:left-8 hidden"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute bottom-0 left-4 z-20 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full sm:left-6 sm:h-3.5 sm:w-3.5 lg:left-8 hidden"
          style={{ backgroundColor: color }}
        />
      </div>
    );
  };

  return (
    <section className={`relative min-h-screen overflow-hidden`}>
      {/* Background Gradients */}
      {/* <div className="absolute top-0 left-0 z-10 h-24 w-full bg-gradient-to-b from-gray-950 via-gray-950 to-transparent" /> */}
      <div className="absolute bottom-0 left-0 z-10 h-24 w-full" />

      {/* Blue Glow Effect */}
      <div className="bg-congress-blue absolute bottom-20 left-1/2 h-64 w-96 -translate-x-1/2 transform rounded-full opacity-75 blur-[200px]" />

      <div className="relative z-20 container mx-auto px-4 py-8 sm:py-12 lg:py-24">
        {/* Main Heading */}
        <div className="mb-0 text-center sm:mb-12 lg:mb-20">
          <h1 className="font-oxanium mx-auto max-w-4xl text-2xl sm:text-4xl leading-tight font-semibold tracking-tight text-white">
            {data.title}
          </h1>
        </div>

        {/* Main Content */}
        <div className="flex items-center justify-center gap-0 sm:gap-8 flex-col-reverse sm:flex-row lg:gap-16">
          {/* Features Timeline - Left Side */}
          <div className="md:max-w-2xl md:w-1/2">
            <div className="relative py-4 sm:py-6 lg:py-8">
              {/* Central timeline axis */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-linear-to-b/increasing from-orange-500 to-teal-400 opacity-15" />
              {/* Mobile left axis */}
              <div className="absolute top-0 bottom-0 left-4 w-[3px] bg-linear-to-b/increasing from-orange-500 to-teal-400 opacity-15 sm:left-6 lg:left-8 hidden" />

              {features.map((feature, index) => (
                <FeatureItem key={index} feature={feature} />
              ))}
            </div>
          </div>

          {/* Product Image - Right Side */}
          <div className="max-w-lg w-1/2 hidden md:block">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src="/images/gate/visualization/product-visualization-suite/glasses.png"
                alt="Beauty product showcase"
                className="h-auto w-full object-contain"
                style={{
                  aspectRatio: "333/500",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                  WebkitMaskComposite: "intersect",
                  maskImage:
                    "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              />

              {/* Additional gradient overlays to match design */}
              <div className="absolute top-0 right-0 h-16 w-1/3 bg-gradient-to-b from-gray-950 to-transparent opacity-50 sm:h-20 lg:h-24" />
              <div className="absolute right-0 bottom-0 h-16 w-1/3 bg-gradient-to-t from-gray-950 to-transparent opacity-50 sm:h-20 lg:h-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Additional Background Elements */}
      <div className="absolute top-0 right-0 h-24 rotate-1 transform w-1/2" />
      <div className="absolute bottom-0 left-0 h-24 -rotate-1 transform w-1/2" />
    </section>
  );
}
