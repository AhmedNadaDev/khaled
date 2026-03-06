interface HubBuildForNailsProps {
  dict?: any;
  locale?: string;
}

export default function HubBuildForNails({ dict, locale }: HubBuildForNailsProps) {
  const isRTL = locale === 'ar';

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Who is this technology built for?",
    cards: [
      {
        title: "Nail Care Brands",
        description: "Let customers preview shades, finishes, and press-on styles before purchasing",
        color: "blue"
      },
      {
        title: "Salons & Nail Technicians",
        description: "Offer clients a virtual trial of colors and styles to boost booking confidence",
        color: "green"
      },
      {
        title: "Beauty Influencers & Content Creators",
        description: "Showcase trendy nail looks and press-on designs in engaging, shoppable content.",
        color: "purple"
      },
      {
        title: "E-commerce Beauty Stores",
        description: "Reduce returns and increase conversions with interactive nail try-ons",
        color: "pink"
      }
    ]
  };

  const data = dict?.hubBuildForNails || fallbackData;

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

      <div className="relative z-10 container mx-auto px-4 pt-12 pb-12 sm:px-6 md:pt-24 md:pb-20">
        {/* Heading */}
        <h1 className={`font-oxanium mx-auto max-w-5xl text-center text-2xl leading-tight font-bold tracking-[-0.02em] text-[#FAFAFA] sm:text-3xl md:text-4xl lg:text-5xl text-center`}>
          {data.title}
        </h1>

        {/* Row of cards with center image */}
        <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:gap-6 md:flex-row md:items-end md:justify-center lg:mt-16 lg:gap-8">
          {/* Mobile: Cards above center image */}
          <div className="flex flex-col gap-4 sm:gap-6 md:hidden">
            {/* Far left (lowered) */}
            <div className="w-full">
              <FeatureCard
                title={data.cards[0].title}
                description={data.cards[0].description}
                fixed={false}
                color={data.cards[0].color}
              />
            </div>

            {/* Left of center */}
            <div className="w-full">
              <FeatureCard
                title={data.cards[1].title}
                description={data.cards[1].description}
                fixed={false}
                color={data.cards[1].color}
              />
            </div>
          </div>

          {/* Center image card */}
          <div className="order-first flex w-full justify-center md:order-none md:w-auto">
            <ImageCard />
          </div>

          {/* Mobile: Cards below center image */}
          <div className="flex flex-col gap-4 sm:gap-6 md:hidden">
            {/* Right of center */}
            <div className="w-full">
              <FeatureCard
                title={data.cards[2].title}
                description={data.cards[2].description}
                fixed={false}
                color={data.cards[2].color}
              />
            </div>

            {/* Far right (lowered) */}
            <div className="w-full">
              <FeatureCard
                title={data.cards[3].title}
                description={data.cards[3].description}
                fixed={false}
                color={data.cards[3].color}
              />
            </div>
          </div>

          {/* Desktop: Original layout */}
          <div className="hidden md:contents">
            {/* Far left (lowered) */}
            <div className="w-full md:w-auto md:translate-y-6">
              <FeatureCard
                title={data.cards[0].title}
                description={data.cards[0].description}
                fixed
                color={data.cards[0].color}
              />
            </div>

            {/* Left of center */}
            <div className="w-full md:w-auto">
              <FeatureCard
                title={data.cards[1].title}
                description={data.cards[1].description}
                fixed
                color={data.cards[1].color}
              />
            </div>

            {/* Right of center */}
            <div className="w-full md:w-auto">
              <FeatureCard
                title={data.cards[2].title}
                description={data.cards[2].description}
                fixed
                color={data.cards[2].color}
              />
            </div>

            {/* Far right (lowered) */}
            <div className="w-full md:w-auto md:translate-y-6">
              <FeatureCard
                title={data.cards[3].title}
                description={data.cards[3].description}
                fixed
                color={data.cards[3].color}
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
        "relative flex flex-col items-center justify-between overflow-hidden rounded-xl border border-white/20 bg-transparent p-3",
        "text-center text-white",
        fixed
          ? "hidden h-[300px] w-[250px] md:flex"
          : "h-[250px] w-full sm:h-[280px] md:h-[300px]",
      ].join(" ")}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-3 pt-6 sm:gap-4 sm:pt-8">
        <div className="space-y-2 text-center">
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
        className={`h-3 w-48 bg-gradient-to-r ${colorClasses[color as keyof typeof colorClasses]} opacity-80 blur-xl sm:w-72`}
      ></div>
    </div>
  );
}

function ImageCard() {
  return (
    <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-xl bg-black/5 sm:h-[350px] md:h-[415px] md:w-[305px] md:max-w-sm">
      <img
        src="/images/hub/9.png"
        alt="Model wearing futuristic AR outfit"
        className="h-full w-full object-cover drop-shadow-[0_0_30px_rgba(124,247,157,0.45)] md:max-h-full md:max-w-full md:object-contain"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = "/images/hub/3.png";
        }}
      />
    </div>
  );
}
