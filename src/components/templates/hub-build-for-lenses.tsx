interface HubBuildForLensesProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dict?: any;
  locale?: string;
}

export default function HubBuildForLenses({ dict, locale = "en" }: HubBuildForLensesProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0C111D]">
      {/* Subtle grid + vignette as background */}
      <div
        className="bg-grid-dark bg-grid-mask absolute inset-0"
        aria-hidden="true"
      />

      {/* Blue blurred wedge (from figma) */}
      <div
        className="absolute top-[-38px] left-[10%] h-[405px] w-[1064px] opacity-10"
        aria-hidden
      >
        <svg
          width="1264"
          height="467"
          viewBox="0 0 1264 467"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <g filter="url(#filter0_f_bg)">
            <path
              d="M366.125 -38H918.385L1164 367H100L366.125 -38Z"
              fill="#0074FF"
              fillOpacity="0.1"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_bg"
              x="0"
              y="-138"
              width="1264"
              height="605"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="50"
                result="effect1_foregroundBlur_bg"
              />
            </filter>
          </defs>
        </svg>
      </div>

      {/* Global rainbow glow line behind cards */}
      {/* <div className="absolute left-0 right-0 mx-auto top-[52%] h-3 bg-gradient-to-r from-[#62B5D1] via-[#7CF79D] via-[#F7EC6F] via-[#F19648] to-[#A44C58] blur-[42px] opacity-70" aria-hidden /> */}

      <div className="relative z-10 container mx-auto px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24">
        {/* Heading */}
        <h1 className="font-oxanium mx-auto max-w-5xl text-center text-2xl leading-tight font-bold tracking-[-0.02em] text-[#FAFAFA] sm:text-3xl md:text-4xl lg:text-5xl">
          {dict?.lensesHub?.buildFor?.title ?? "Built to serve every step of the lens experience"}
        </h1>

        {/* Row of cards with center image */}
        <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:gap-6 md:mt-16 md:flex-row md:items-end md:justify-center lg:gap-8">
          {/* Mobile Layout - Cards stacked vertically */}
          <div className="space-y-4 md:hidden">
            {/* Center image card - top in mobile */}
            <div className="flex w-full justify-center">
              <ImageCard />
            </div>

            {/* All feature cards stacked below */}
            <div className="space-y-4">
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[0]?.title ?? "Makeup & Beauty Influencers"}
                description={dict?.lensesHub?.buildFor?.items?.[0]?.description ?? "Create interactive, trend-driven content by pairing lens try-ons with full makeup looks, inspiring audiences and driving stronger social engagement"}
                color="blue"
              />
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[1]?.title ?? "Contact Lens Brands"}
                description={dict?.lensesHub?.buildFor?.items?.[1]?.description ?? "Give shoppers the ability to virtually try different colored lenses, helping them discover the shade that suits their style and boosting purchase confidence"}
                color="green"
              />
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[2]?.title ?? "Optical Retailers"}
                description={dict?.lensesHub?.buildFor?.items?.[2]?.description ?? "Upgrade both in-store and online experiences with lifelike AR lens visualization, making the shopping journey smoother and more engaging for customers"}
                color="purple"
              />
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[3]?.title ?? "E-commerce Beauty & Eyewear Stores"}
                description={dict?.lensesHub?.buildFor?.items?.[3]?.description ?? "Reduce hesitation and abandoned carts by showing realistic before-and-after eye transformations, leading to higher conversion rates and fewer returns"}
                color="pink"
              />
            </div>
          </div>

          {/* Desktop Layout - Original horizontal layout */}
          <div className="hidden md:flex md:flex-row md:items-end md:justify-center lg:gap-8">
            {/* Far left (lowered) */}
            <div className="md:w-auto md:translate-y-6">
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[0]?.title ?? "Makeup & Beauty Influencers"}
                description={dict?.lensesHub?.buildFor?.items?.[0]?.description ?? "Create interactive, trend-driven content by pairing lens try-ons with full makeup looks, inspiring audiences and driving stronger social engagement"}
                fixed
                color="blue"
              />
            </div>

            {/* Left of center */}
            <div className="md:w-auto">
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[1]?.title ?? "Contact Lens Brands"}
                description={dict?.lensesHub?.buildFor?.items?.[1]?.description ?? "Give shoppers the ability to virtually try different colored lenses, helping them discover the shade that suits their style and boosting purchase confidence"}
                fixed
                color="green"
              />
            </div>

            {/* Center image card */}
            <div className="md:w-auto">
              <ImageCard />
            </div>

            {/* Right of center */}
            <div className="md:w-auto">
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[2]?.title ?? "Optical Retailers"}
                description={dict?.lensesHub?.buildFor?.items?.[2]?.description ?? "Upgrade both in-store and online experiences with lifelike AR lens visualization, making the shopping journey smoother and more engaging for customers"}
                fixed
                color="purple"
              />
            </div>

            {/* Far right (lowered) */}
            <div className="md:w-auto md:translate-y-6">
              <FeatureCard
                title={dict?.lensesHub?.buildFor?.items?.[3]?.title ?? "E-commerce Beauty & Eyewear Stores"}
                description={dict?.lensesHub?.buildFor?.items?.[3]?.description ?? "Reduce hesitation and abandoned carts by showing realistic before-and-after eye transformations, leading to higher conversion rates and fewer returns"}
                fixed
                color="pink"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  fixed?: boolean;
  color?: string;
}

function FeatureCard({
  title,
  description,
  fixed = false,
  color = "blue",
}: FeatureCardProps) {
  const colorClasses = {
    blue: "from-blue-400 to-blue-600",
    green: "from-green-400 to-green-600",
    purple: "from-purple-400 to-purple-600",
    pink: "from-pink-400 to-pink-600",
    orange: "from-orange-400 to-orange-600",
  };

  return (
    <div
      className={[
        "relative flex flex-col items-center justify-between overflow-hidden rounded-xl border border-white/20 bg-transparent p-3 sm:p-4",
        "text-center text-white",
        fixed
          ? "hidden h-[250px] w-full sm:h-[280px] md:flex md:h-[300px] md:w-[250px]"
          : "h-[250px] w-full sm:h-[280px] md:h-[300px]",
      ].join(" ")}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-3 pt-6 sm:gap-4 sm:pt-8">
        <div className="space-y-1 text-center sm:space-y-2">
          <h3 className="font-montserrat text-lg leading-6 font-bold text-white sm:text-xl sm:leading-7">
            {title}
          </h3>
          <p className="font-montserrat text-sm leading-5 text-gray-300 sm:text-base sm:leading-6">
            {description}
          </p>
        </div>
      </div>

      {/* Glow Effect */}
      <div
        className={`h-2 w-48 bg-gradient-to-r sm:h-3 sm:w-60 md:w-72 ${colorClasses[color as keyof typeof colorClasses]} opacity-80 blur-xl`}
      ></div>
    </div>
  );
}

function ImageCard() {
  return (
    <div className="relative flex h-[200px] w-full max-w-sm items-center justify-center overflow-hidden rounded-xl bg-black/5 sm:h-[250px] md:h-[415px] md:w-[305px]">
      <img
        src="/images/hub/7.png"
        alt="Model wearing futuristic AR outfit"
        className="max-h-full max-w-full object-contain drop-shadow-[0_0_30px_rgba(124,247,157,0.45)]"
      />
    </div>
  );
}
