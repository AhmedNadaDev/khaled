import React, { useState, useEffect } from "react";

// --- 1. THE SVG ICONS ---

const IconCamera = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M20.474 15.007C17.255 17.297 12.765 17.008 9.87799 14.121"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.526 8.993C6.745 6.703 11.235 6.992 14.122 9.879"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.776 14.898C16.72 13.841 19.217 10.095 18.841 6.161"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.224 9.10201C7.28002 10.159 4.78302 13.905 5.15902 17.839"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.898 12.776C15.955 8.832 13.959 4.797 10.364 3.155"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.10197 11.224C8.04497 15.168 10.041 19.203 13.636 20.845"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.364 5.63604C21.8787 9.15076 21.8787 14.8492 18.364 18.3639C14.8493 21.8787 9.1508 21.8787 5.6361 18.3639C2.12138 14.8492 2.12138 9.15074 5.6361 5.63604C9.15082 2.12132 14.8493 2.12132 18.364 5.63604"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.1213 9.87868C15.2929 11.0502 15.2929 12.9497 14.1213 14.1213C12.9497 15.2929 11.0502 15.2929 9.87868 14.1213C8.70711 12.9497 8.70711 11.0502 9.87868 9.87868C11.0502 8.70711 12.9497 8.70711 14.1213 9.87868"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconGlasses = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.091 18.2246H11.9089C11.113 18.2248 10.3498 18.5411 9.78705 19.1039L9.47392 19.4171C9.09854 19.7926 8.58929 20.0035 8.05833 20.0033H6.99789C5.34035 20.0033 3.99664 18.6596 3.99664 17.0021V14.0008C3.99664 12.3433 5.34035 10.9996 6.99789 10.9996H17.0021C18.6596 10.9996 20.0033 12.3433 20.0033 14.0008V17.0021C20.0033 18.6596 18.6596 20.0033 17.0021 20.0033H15.9416C15.4107 20.0035 14.9014 19.7926 14.526 19.4171L14.2129 19.1039C13.6502 18.5411 12.8869 18.2248 12.091 18.2246Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.68463 4.36982C9.5637 3.4901 10.7564 2.99583 12 2.99583C13.2437 2.99583 14.4363 3.4901 15.3154 4.36982"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.3423 6.99792C11.258 6.08276 12.742 6.08276 13.6577 6.99792"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.80109 13.5006H14.1989"
      stroke="#323232"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconWand2 = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 16.0017V17.0021"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 6.99791V7.99833"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.17043 14.8296L8.46304 15.537"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.537 8.46299L14.8296 9.17039"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="2.99622"
      y="2.99625"
      width="18.0075"
      height="18.0075"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.4316 16.4315L11.9297 11.9297"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.99834 12H6.99792"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.0021 12H16.0017"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.17043 9.17039L8.46304 8.46299"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSD = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.13474 14.5H9.25281C9.94161 14.5 10.5 13.9416 10.5 13.2528V13.2416C10.5 12.5528 9.94161 11.9944 9.25281 11.9944H8.24719C7.55838 11.9944 7 11.436 7 10.7472V10.7472C7 10.0584 7.55838 9.50001 8.24719 9.5H10.1111"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.5 9.5V14.5H15.25C16.2165 14.5 17 13.7165 17 12.75V11.25C17 10.2835 16.2165 9.5 15.25 9.5L13.5 9.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconCertificate = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.555 11.223L11.61 13.168L10.444 12.001"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.27501 12.814L7.93901 13.683L8.08301 14.764C8.16301 15.364 8.63401 15.836 9.23401 15.916L10.319 16.061L11.187 16.725C11.667 17.092 12.334 17.092 12.814 16.725L13.683 16.061H13.682L14.764 15.917C15.364 15.837 15.836 15.366 15.916 14.766L16.061 13.682C16.061 13.683 16.397 13.243 16.725 12.814C17.092 12.334 17.092 11.667 16.725 11.187L16.061 10.318L15.917 9.237C15.837 8.637 15.366 8.165 14.766 8.085L13.681 7.94L12.813 7.276C12.333 6.909 11.666 6.909 11.186 7.276L10.317 7.94H10.318L9.23601 8.083C8.63601 8.163 8.16401 8.634 8.08401 9.234L7.93901 10.318C7.93901 10.317 7.60301 10.757 7.27501 11.186C6.90801 11.667 6.90801 12.333 7.27501 12.814Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconShoppingBag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M18.062 9L17.924 6.933C17.89 6.408 17.453 6 16.927 6H4.79802C4.27102 6 3.83502 6.408 3.80002 6.933L3.00502 18.867C2.92802 20.021 3.84302 21 5.00002 21H9.00002"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20 21H13.25C12.698 21 12.25 20.552 12.25 20V16.375C12.25 15.823 12.698 15.375 13.25 15.375H20C20.552 15.375 21 15.823 21 16.375V20C21 20.552 20.552 21 20 21Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.692 15.38C17.246 15.38 18.389 15.2 19.116 14.441C19.651 13.882 19.651 12.977 19.116 12.418C18.581 11.859 17.713 11.859 17.178 12.418C16.359 13.274 16.692 15.38 16.692 15.38Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.558 15.38C16.004 15.38 14.861 15.2 14.134 14.441C13.599 13.882 13.599 12.977 14.134 12.418C14.669 11.859 15.537 11.859 16.072 12.418C16.891 13.274 16.558 15.38 16.558 15.38Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.86206 8V5C7.86206 3.343 9.20506 2 10.8621 2V2C12.5191 2 13.8621 3.343 13.8621 5V8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- 2. UPDATED FEATURE CARD (With Animation) ---

interface FeatureCardProps {
  icon: React.ElementType;
  color: string;
  title: string;
  description: string;
  index?: number;
}

export const FeatureCard = ({
  icon: Icon,
  color,
  title,
  description,
  index = 0,
}: FeatureCardProps) => {
  return (
    <>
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

      <div
        className="group relative flex flex-col items-center overflow-hidden rounded-[16px] border bg-black/20 backdrop-blur-sm transition-all duration-300"
        style={{
          width: "100%",
          maxWidth: "320px",
          minHeight: "218px",
          padding: "20px 16px 0px",
          boxShadow: `inset 0 1px 0 0 rgba(255, 255, 255, 0.05), inset 0 -2px 0 0 ${color}`,
          borderColor: "rgba(255, 255, 255, 0.05)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[16px] border border-transparent transition-colors duration-300 group-hover:border-[var(--hover-color)]"
          style={{ "--hover-color": `${color}4D` } as any}
        ></div>

        {/* Top ambient glow */}
        <div
          className="absolute top-0 left-1/2 h-20 w-20 -translate-x-1/2 transform rounded-full opacity-0 blur-[30px] transition-opacity duration-300 group-hover:opacity-20"
          style={{ backgroundColor: color }}
        ></div>

        {/* ICON CONTAINER - Size: 16 (64px) to match reference */}
        <div className="relative mb-5 flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          {/* Pulsing Background Glow Icon - Size: 8 (32px) */}
          {Icon && (
            <div
              className="animate-on-off absolute h-8 w-8 blur-[8px]"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Icon
                className="h-full w-full object-contain"
                style={{
                  color: color,
                  filter: `drop-shadow(0 0 4px ${color})`,
                }}
              />
            </div>
          )}

          {/* Foreground Icon - Size: 8 (32px) */}
          {Icon && (
            <div
              className="animate-on-off relative z-10 h-8 w-8 drop-shadow-lg"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Icon
                className="h-full w-full object-contain"
                style={{
                  color: color,
                  filter: `drop-shadow(0 0 0 ${color})`,
                }}
              />
            </div>
          )}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          <h3
            className="font-montserrat font-semibold"
            style={{
              fontSize: "18px",
              lineHeight: "28px",
              color: "#FAFAFA",
            }}
          >
            {title}
          </h3>
          <p
            className="font-montserrat pb-6 font-normal"
            style={{
              fontSize: "14px",
              lineHeight: "20px",
              color: "#F0F1F1",
            }}
          >
            {description}
          </p>
        </div>

        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 transform"
          style={{
            width: "140%",
            height: "12px",
            background: color,
            filter: "blur(20px)",
            opacity: 1,
          }}
        ></div>
      </div>
    </>
  );
};

// --- 3. THE PARENT SECTION WITH MOBILE SLIDER ---

type Props = {
  dict: any;
  locale: string;
};

export default function FeaturesSection({ dict, locale }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const iconMeta = [
    { icon: IconCamera, iconColor: "#4AA0F7" },
    { icon: IconGlasses, iconColor: "#4AA0F7" },
    { icon: IconWand2, iconColor: "#4AA0F7" },
    { icon: IconSD, iconColor: "#4AA0F7" },
    { icon: IconCertificate, iconColor: "#4AA0F7" },
    { icon: IconShoppingBag, iconColor: "#4AA0F7" },
  ];

  const features = (dict?.features ?? []).map((f: any, i: number) => ({
    ...f,
    icon: iconMeta[i]?.icon,
    iconColor: iconMeta[i]?.iconColor,
  }));

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % features.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [features.length]);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="boxed-section py-8 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-12 md:mb-16">
          <h2 className="font-oxanium mb-3 text-2xl font-bold tracking-tight text-white sm:mb-6 sm:text-3xl md:text-4xl">
            {locale === "en" ? (
              <>
                Key <span style={{ color: "#4AA0F7" }}>Features</span>
              </>
            ) : (
              "الميزات الرئيسية"
            )}
          </h2>
          <p className="font-montserrat text-[#F0F1F1] mx-auto text-sm sm:text-base md:text-lg lg:text-xl">
            {dict?.subtitle}
          </p>
        </div>

        {/* Mobile Slider (visible only on mobile) */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(${locale === "en" ? `-${currentSlide * 100}` : `${currentSlide * 100}`}%)`,
              }}
            >
              {features.map((feature: any, index: number) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-4"
                  style={{ minWidth: "100%" }}
                >
                  <div className="flex justify-center">
                    <FeatureCard
                      index={index}
                      icon={feature.icon}
                      color={feature.iconColor}
                      title={feature.title}
                      description={feature.description}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {features.map((_: any, index: number) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className="h-2 w-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor:
                    currentSlide === index ? "#4AA0F7" : "#FFFFFF40",
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid (visible only on tablet and above) */}
        <div className="hidden grid-cols-1 place-items-center gap-6 px-4 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:px-28">
          {features.map((feature: any, index: number) => (
            <FeatureCard
              key={index}
              index={index}
              icon={feature.icon}
              color={feature.iconColor}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}