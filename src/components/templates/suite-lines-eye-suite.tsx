interface SuiteLinesEyeSuiteProps {
  dict?: {
    makeupSuites: {
      eyeSuite: {
        suiteLines?: {
          title: string;
          features: Array<{
            title: string;
            description: string;
            color: string;
            position: string;
          }>;
        };
      };
    };
  };
  locale?: string;
}

export default function SuiteLinesEyeSuite({
  dict,
  locale,
}: SuiteLinesEyeSuiteProps) {
  const isRTL = locale === "ar";

  // Use translations if available, otherwise fallback to hardcoded values
  const features = dict?.makeupSuites?.eyeSuite?.suiteLines?.features || [
    {
      title: "All-in-One Discovery",
      description: "Find, try, and love perfect eye products.",
      color: "#A44C58",
      position: "left",
    },
    {
      title: "Boosts Sale",
      description: "Increases conversions and engagement.",
      color: "#D67C4E",
      position: "right",
    },
    {
      title: "Fewer Returns",
      description: "Realistic previews ensure the right choice.",
      color: "#F3B556",
      position: "left",
    },
    {
      title: "Drives UGC",
      description: "Encourages shareable, influencer-ready content.",
      color: "#F7EC6F",
      position: "right",
    },
    {
      title: "Smart Insights",
      description: "Tracks trends and user behavior.",
      color: "#7CF79D",
      position: "left",
    },
    {
      title: "Easy Integration",
      description: "Works with sites, apps, and smart mirrors.",
      color: "#62B5D1",
      position: "right",
    },
  ];

  const title =
    dict?.makeupSuites?.eyeSuite?.suiteLines?.title ||
    "Eyes Suite Empowers Modern Beauty Brands";

  const FeatureItem = ({ feature }: { feature: (typeof features)[0] }) => {
    const isLeft = feature.position === "left";
    const color = feature.color;

    return (
      <div
        className={`relative mb-16 grid grid-cols-1 items-start pb-8 lg:mb-20 lg:grid-cols-2`}
      >
        {/* Content */}
        <div
          className={`${isLeft ? "lg:col-start-1 lg:justify-self-end lg:text-end" : "lg:col-start-2 lg:justify-self-start"} mx-8 max-w-sm`}
        >
          <div className="rounded-lg bg-transparent p-5">
            <h3 className="font-oxanium mb-2 text-xl leading-tight font-bold text-white lg:text-2xl">
              {feature.title}
            </h3>
            <p className="font-montserrat text-base leading-relaxed font-semibold text-white lg:text-lg">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Horizontal line to center (desktop) - placed below content */}
        <div
          className={`absolute bottom-0 hidden h-px lg:block ${isLeft ? "right-1/2 left-0" : "right-0 left-1/2"}`}
          style={{ backgroundColor: color }}
        />
        {/* Faded extension past the dot (desktop) */}
        {/* <div className={`hidden lg:block absolute bottom-0 h-px ${isLeft ? 'left-1/2 w-24' : 'right-1/2 w-24'} opacity-30`} style={{ backgroundColor: color }} /> */}
        {/* Dot at center (desktop) */}
        <div
          className="absolute bottom-0 left-1/2 z-20 hidden h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full lg:block"
          style={{ backgroundColor: color }}
        />

        {/* Mobile: left-aligned mini timeline under content */}
        <div
          className="absolute right-auto bottom-0 left-8 h-px w-90 lg:hidden"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute bottom-0 left-8 z-20 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full lg:hidden"
          style={{ backgroundColor: color }}
        />
      </div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-950">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 z-10 h-24 w-full bg-gradient-to-b from-gray-950 via-gray-950 to-transparent" />
      <div className="absolute bottom-0 left-0 z-10 h-24 w-full bg-gradient-to-t from-gray-950 via-gray-950 to-transparent" />

      {/* Blue Glow Effect */}
      <div className="bg-congress-blue absolute bottom-20 left-1/2 h-64 w-96 -translate-x-1/2 transform rounded-full opacity-75 blur-[200px]" />

      <div className="relative z-20 container mx-auto py-12 lg:py-24">
        {/* Main Heading */}
        <div className="mb-12 text-center lg:mb-20">
          <h1
            className={`font-oxanium mx-auto max-w-4xl text-4xl leading-tight font-bold tracking-tight text-white lg:text-6xl ${isRTL ? "rtl" : "ltr"}`}
          >
            {title}
          </h1>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-16">
          {/* Features Timeline - Left Side */}
          <div className="w-full max-w-2xl lg:w-1/2">
            <div className="relative py-8">
              {/* Central timeline axis */}
              <div className="absolute top-0 bottom-0 left-1/2 hidden w-[3px] bg-linear-to-b/increasing from-orange-500 to-teal-400 lg:block" />
              {/* Mobile left axis */}
              <div className="absolute top-0 bottom-0 left-8 w-[3px] bg-linear-to-b/increasing from-orange-500 to-teal-400 lg:hidden" />

              {features.map((feature, index) => (
                <FeatureItem key={index} feature={feature} />
              ))}
            </div>
          </div>

          {/* Product Image - Right Side */}
          <div className="hidden w-full max-w-lg lg:block lg:w-1/2">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/4adc9c0ae913a385a10979478ef630f632c9865d?width=1336"
                alt="Beauty product showcase"
                className="h-auto w-full object-contain opacity-25"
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
              <div className="absolute top-0 right-0 h-24 w-1/3 bg-gradient-to-b from-gray-950 to-transparent opacity-50" />
              <div className="absolute right-0 bottom-0 h-24 w-1/3 bg-gradient-to-t from-gray-950 to-transparent opacity-50" />
            </div>
          </div>
        </div>
      </div>

      {/* Additional Background Elements */}
      <div className="absolute top-0 right-0 h-24 w-full rotate-1 transform bg-gradient-to-b from-gray-950 to-transparent lg:w-1/2" />
      <div className="absolute bottom-0 left-0 h-24 w-full -rotate-1 transform bg-gradient-to-t from-gray-950 to-transparent lg:w-1/2" />
    </div>
  );
}
