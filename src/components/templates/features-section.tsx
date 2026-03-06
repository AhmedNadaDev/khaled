import { useEffect, useState } from "react";

import { FeatureCard } from "../FeatureCard";

export default function FeaturesSection({
  dict,
  locale,
}: {
  dict: any;
  locale?: string;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const iconPaths = [
    "/svgs/wifi.svg",
    "/svgs/lamp.svg",
    "/svgs/api.svg",
    "/svgs/analytics.svg",
    "/svgs/hand-cursor.svg",
    "/svgs/lock.svg",
  ];

  const cardColors = [
    "#A74F57",
    "#F2A44E",
    "#F3BA58",
    "#D2EF7C",
    "#8DF596",
    "#66BECA",
  ];

  const features =
    dict?.features?.items?.map((item: any, index: number) => ({
      iconPath: iconPaths[index],
      title: item.title,
      description: item.description,
      iconColor: cardColors[index],
    })) || [];

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section className="xs:py-10 boxed-section relative py-20 overflow-hidden">
      <div className="pointer-events-none absolute left-0 z-10 h-[400px] w-full max-w-[800px] rounded-full bg-[#4AA0F7] opacity-10 blur-[120px]"></div>
      <div className="pointer-events-none absolute top-1/2 right-0 z-10 h-[400px] w-full max-w-[800px] rounded-full bg-[#4AA0F7] opacity-10 blur-[120px]"></div>
      <div>
        <div className="mb-16 text-center">
          <h2 className="font-oxanium text-3xl leading-tight font-semibold tracking-tight text-white lg:text-5xl">
            {dict?.features?.title || "Key Features"}
          </h2>
        </div>

        <div className="mx-auto hidden max-w-6xl grid-cols-1 justify-items-center gap-8 md:grid md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature: any, index: number) => (
            <FeatureCard
              key={index}
              img={feature.iconPath}
              color={feature.iconColor}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <div className="mx-auto max-w-6xl md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(${locale === "ar" ? `${currentSlide * 100}` : `-${currentSlide * 100}`}%)`,
              }}
            >
              {features.map((feature: any, index: number) => (
                <div
                  key={index}
                  className="flex w-full flex-shrink-0 justify-center px-4"
                >
                  <FeatureCard
                    img={feature.iconPath}
                    color={feature.iconColor}
                    title={feature.title}
                    description={feature.description}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {features.map((_: any, index: number) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentSlide ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute top-20 right-0 opacity-75">
        <svg
          width="360"
          height="548"
          viewBox="0 0 766 1466"
          fill="none"
          className="transform"
        >
          <g opacity="0.75" filter="url(#filter0_f_bg1)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M631.612 488.217C671.903 498.013 709.815 512.716 741.511 550.052C777.699 592.679 820.025 641.679 819.239 709.231C818.458 776.393 769.106 813.484 737.868 863.133C703.87 917.168 682.026 1003.88 631.612 1007.44C580.745 1011.03 544.815 938.142 514.457 878.918C489.158 829.563 484.497 770.135 478.752 709.231C471.517 632.53 439.552 540.53 477.378 485.838C515.205 431.146 578.901 475.403 631.612 488.217Z"
              fill="#0B4884"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_bg1"
              x="0.916687"
              y="0.823425"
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
                result="effect1_foregroundBlur_1632_2965"
              />
            </filter>
          </defs>
        </svg>
      </div>

      <div className="pointer-events-none absolute bottom-20 left-0 opacity-75">
        <svg
          width="360"
          height="548"
          viewBox="0 0 852 1466"
          fill="none"
          className="transform"
        >
          <g opacity="0.75" filter="url(#filter0_f_bg2)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M205.362 488.171C245.653 497.967 283.565 512.67 315.261 550.006C351.449 592.633 393.775 641.634 392.989 709.185C392.208 776.347 342.856 813.438 311.618 863.087C277.62 917.122 255.776 1003.83 205.362 1007.39C154.495 1010.99 118.565 938.096 88.207 878.872C62.9082 829.517 58.2473 770.089 52.5022 709.185C45.267 632.484 13.3018 540.484 51.1281 485.792C88.9549 431.1 152.651 475.357 205.362 488.171Z"
              fill="#0B4884"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_bg2"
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
                result="effect1_foregroundBlur_1632_2966"
              />
            </filter>
          </defs>
        </svg>
      </div>
    </section>
  );
}
