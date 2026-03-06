interface WhatBrandsSayProps {
  dict?: {
    whatBrandsSay?: {
      title: string;
      description: string;
      testimonials: Array<{
        id: number;
        brand: string;
        quote: string;
        gradient: string;
      }>;
    };
  };
  locale?: string;
}

export default function WhatBrandsSay({ dict, locale }: WhatBrandsSayProps) {
  const isRTL = locale === 'ar';

  // Fallback data when dict is not provided
  const fallbackData = {
    title: "What Brands Say",
    description: "Trusted by industry leaders across AR, AI, and Visualization Technologies. See how Novagates empowers businesses to scale, innovate, and transform their customer experience.",
    testimonials: [
      {
        id: 1,
        brand: "L'ORÉAL GROUPE",
        quote: "Novagates helped us accelerate our product visualization pipeline. The seamless integration cut our time-to-market in half.",
        gradient: "from-blue-400 to-purple-400"
      },
      {
        id: 2,
        brand: "DIOR",
        quote: "Their AR solutions gave us a competitive edge. Our clients now enjoy an immersive, interactive experience like never before.",
        gradient: "from-green-400 to-blue-400"
      },
      {
        id: 3,
        brand: "MAC",
        quote: "With Novagates' AI Tech Gate, we enhanced personalization and saw a 35% boost in customer engagement.",
        gradient: "from-purple-400 to-pink-400"
      },
      {
        id: 4,
        brand: "MAYBELLINE NEW YORK",
        quote: "With Novagates' AI Tech Gate, we enhanced personalization and saw a 35% boost in customer engagement.",
        gradient: "from-orange-400 to-pink-400"
      }
    ]
  };

  const data = dict?.whatBrandsSay || fallbackData;

  // Function to scroll testimonial carousel
  const scrollTestimonial = (direction: "left" | "right") => {
    const container = document.getElementById("testimonial-container");
    if (container) {
      const scrollAmount = 400 + 24; // card width + gap
      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section className={`relative mt-24 sm:mt-32 lg:mt-48 px-4 py-12 sm:py-16 lg:py-24 sm:px-6 lg:px-20`}>
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16 text-center">
          <h2 className="font-oxanium relative text-2xl sm:text-3xl leading-tight font-bold tracking-tight text-white lg:text-4xl xl:text-5xl">
            <span className="relative z-10 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] drop-shadow-[0_0_20px_rgba(34,211,238,0.6)] drop-shadow-[0_0_30px_rgba(34,211,238,0.4)]">
              {data.title}
            </span>
            {/* Lampu Neon Effect */}
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-90 blur-[2px]"></div>
            <div className="animation-delay-500 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-70 blur-[4px]"></div>
            <div className="animation-delay-1000 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-50 blur-[6px]"></div>
            <div className="animation-delay-1500 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-30 blur-[8px]"></div>
            <div className="animation-delay-2000 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-20 blur-[12px]"></div>

            {/* Additional Glow Rings */}
            <div className="animation-delay-2500 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-15 blur-[16px]"></div>
            <div className="animation-delay-3000 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-10 blur-[20px]"></div>

            {/* Pulsing Light Effect */}
            <div className="animation-delay-3500 absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent opacity-5 blur-[25px]"></div>
          </h2>
          <p className="font-montserrat mx-auto mt-4 sm:mt-6 max-w-4xl text-base sm:text-lg leading-6 sm:leading-7 text-white lg:text-xl">
            {data.description}
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <div
            id="testimonial-container"
            className="scrollbar-hide flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-6 sm:pb-8"
          >
            {data.testimonials.map((testimonial) => (
              <div key={testimonial.id} className="flex min-w-[280px] sm:min-w-[320px] lg:min-w-[400px] flex-col">
                {/* Header Card - Separate card with negative margin bottom */}
                <div className="relative z-20 mx-auto mb-[-8px] sm:mb-[-12px] inline-block rounded-lg border border-white/20 bg-[#000816] px-4 py-2 sm:px-6 sm:py-3 text-center">
                  <span className="font-oxanium relative text-sm sm:text-base lg:text-lg font-bold text-white">
                    <span
                      className="font-oxanium relative z-10 text-lg font-bold text-white"
                      style={{
                        textShadow: `
                          0 0 5px #fff,
                          0 0 10px #fff,
                          0 0 20px #fff,
                          0 0 40px #fff,
                          0 0 80px #fff,
                          0 0 100px #fff
                        `,
                        animation: "flicker 1.5s infinite",
                      }}
                    >
                      {testimonial.brand}
                    </span>
                  </span>
                </div>

                {/* Content Card */}
                <div className="relative flex h-[160px] sm:h-[180px] lg:h-[200px] flex-col items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-transparent p-4 sm:p-6 lg:p-8">
                  {/* Quote Content */}
                  <div className="relative z-10 space-y-3 sm:space-y-4 text-center">
                    <blockquote className="font-montserrat text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 text-white italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                  </div>

                  {/* Glow Effect */}
                  <div className={`h-3 w-48 sm:w-60 lg:w-72 bg-gradient-to-r ${testimonial.gradient} opacity-80 blur-xl`}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="mt-6 sm:mt-8 flex justify-center gap-3 sm:gap-4">
            <button
              onClick={() => scrollTestimonial("left")}
              className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-all duration-300 hover:bg-white/20"
            >
              <svg
                width="16"
                height="16"
                className="sm:w-5 sm:h-5"
                viewBox="0 0 20 20"
                fill="none"
                className="text-white transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => scrollTestimonial("right")}
              className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-all duration-300 hover:bg-white/20"
            >
              <svg
                width="16"
                height="16"
                className="sm:w-5 sm:h-5"
                viewBox="0 0 20 20"
                fill="none"
                className="text-white transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M7.5 15L12.5 10L7.5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Background blur effects */}
      <div className="pointer-events-none absolute top-20 left-0 opacity-75">
        <svg
          width="360"
          height="548"
          viewBox="0 0 852 1466"
          fill="none"
          className="transform"
        >
          <g opacity="0.75" filter="url(#filter0_f_brands)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M205.362 488.171C245.653 497.967 283.565 512.67 315.261 550.006C351.449 592.633 393.775 641.634 392.989 709.185C392.208 776.347 342.856 813.438 311.618 863.087C277.62 917.122 255.776 1003.83 205.362 1007.39C154.495 1010.99 118.565 938.096 88.207 878.872C62.9082 829.517 58.2473 770.089 52.5022 709.185C45.267 632.484 13.3018 540.484 51.1281 485.792C88.9549 431.1 152.651 475.357 205.362 488.171Z"
              fill="#0B4884"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_brands"
              x="-425.333"
              y="0.777527"
              width="1276.67"
              height="1465.08"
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
                stdDeviation="229.167"
                result="effect1_foregroundBlur_1632_2970"
              />
            </filter>
          </defs>
        </svg>
      </div>

      <div className="pointer-events-none absolute right-0 bottom-20 opacity-75">
        <svg
          width="360"
          height="548"
          viewBox="0 0 719 1466"
          fill="none"
          className="transform"
        >
          <g opacity="0.75" filter="url(#filter0_f_brands2)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M631.362 488.171C671.653 497.967 709.565 512.67 741.261 550.006C777.449 592.633 819.775 641.634 818.989 709.185C818.208 776.347 768.856 813.438 737.618 863.087C703.62 917.122 681.776 1003.83 631.362 1007.39C580.495 1010.99 544.565 938.096 514.207 878.872C488.908 829.517 484.247 770.089 478.502 709.185C471.267 632.484 439.302 540.373 477.128 498.964C514.955 417.554 578.651 483.43 631.362 488.171Z"
              fill="#0B4884"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_brands2"
              x="0.666687"
              y="0.777527"
              width="1276.67"
              height="1465.08"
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
                stdDeviation="229.167"
                result="effect1_foregroundBlur_1632_2971"
              />
            </filter>
          </defs>
        </svg>
      </div>
    </section>
  );
}
