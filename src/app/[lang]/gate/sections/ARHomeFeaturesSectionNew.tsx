import React from "react";

const IconRoom = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 22V12H15V22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconEye = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="12"
      r="3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconPalette = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C13.66 22 15 20.66 15 19V18.5C15 17.94 15.22 17.42 15.59 17.04C15.95 16.67 16.22 16.12 16.22 15.5C16.22 14.12 17.34 13 18.72 13H20C21.66 13 23 11.66 23 10C23 5.58 18.42 2 12 2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="6.5" cy="11.5" r="1.5" fill="currentColor" />
    <circle cx="9.5" cy="7.5" r="1.5" fill="currentColor" />
    <circle cx="14.5" cy="7.5" r="1.5" fill="currentColor" />
    <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor" />
  </svg>
);

const IconShield = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 12L11 14L15 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconGlobe = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 12H22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 2C14.5 4.5 16 8 16 12C16 16 14.5 19.5 12 22C9.5 19.5 8 16 8 12C8 8 9.5 4.5 12 2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconChart = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M18 20V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 20V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 20V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface FeatureCardProps {
  icon: React.ElementType;
  color: string;
  title: string;
  description: string;
  index?: number;
}

const FeatureCard = ({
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
          minHeight: "230px",
          padding: "20px 16px 0px",
          boxShadow: `inset 0 1px 0 0 rgba(255, 255, 255, 0.05), inset 0 -2px 0 0 ${color}`,
          borderColor: "rgba(255, 255, 255, 0.05)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[16px] border border-transparent transition-colors duration-300 group-hover:border-[var(--hover-color)]"
          style={{ "--hover-color": `${color}4D` } as any}
        ></div>

        <div
          className="absolute top-0 left-1/2 h-16 w-16 -translate-x-1/2 transform rounded-full opacity-0 blur-[20px] transition-opacity duration-300 group-hover:opacity-20"
          style={{ backgroundColor: color }}
        ></div>

        <div className="relative mb-5 flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/10 bg-white/5">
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
          {Icon && (
            <div
              className="animate-on-off relative z-10 h-8 w-8"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Icon
                className="h-full w-full object-contain"
                style={{ color: color, filter: `drop-shadow(0 0 0 ${color})` }}
              />
            </div>
          )}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          <h3
            className="font-montserrat font-semibold"
            style={{ fontSize: "20px", lineHeight: "30px", color: "#FAFAFA" }}
          >
            {title}
          </h3>
          <p
            className="font-montserrat pb-6 font-normal"
            style={{ fontSize: "16px", lineHeight: "24px", color: "#F0F1F1" }}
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

interface FeatureItem {
  title: string;
  description?: string;
  subtitle?: string;
  icon?: React.ElementType;
}

interface ARHomeFeaturesProps {
  dict?: any;
  title?: string;
  description?: string;
  features?: FeatureItem[];
}

export default function ARHomeFeaturesSectionNew({
  dict,
  title,
  description,
  features: customFeatures,
}: ARHomeFeaturesProps) {
  // Default Icon Meta
  const iconMeta = [
    { icon: IconRoom, iconColor: "#C2406B" },
    { icon: IconEye, iconColor: "#C2406B" },
    { icon: IconPalette, iconColor: "#C2406B" },
    { icon: IconShield, iconColor: "#C2406B" },
    { icon: IconGlobe, iconColor: "#C2406B" },
    { icon: IconChart, iconColor: "#C2406B" },
  ];

  const displayTitle = title || dict?.title || "Key Features";

  const displaySectionDesc = description || dict?.subtitle || "";

  const rawFeatures = customFeatures || dict?.features || [];

  const finalFeatures = rawFeatures.map((f: any, i: number) => ({
    ...f,
    icon: f.icon || iconMeta[i % iconMeta.length]?.icon,
    iconColor: iconMeta[i % iconMeta.length]?.iconColor,
    description: f.subtitle || f.description,
  }));

  return (
    <section className="boxed-section bg-[#0d0306] py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-12 md:mb-16">
          <h2
            className="font-oxanium mb-4 text-2xl font-bold tracking-tight text-white sm:mb-6 sm:text-3xl md:text-4xl"
            dangerouslySetInnerHTML={{
              __html: displayTitle.replace(
                "Features",
                '<span style="color: #9E2D4F">Features</span>',
              ),
            }}
          />
          <p className="font-montserrat text-vto-text-secondary mx-auto max-w-[1280px] text-sm sm:text-base md:text-lg lg:text-xl">
            {displaySectionDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 place-items-center gap-6 px-4 sm:px-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 lg:px-28">
          {finalFeatures.map((feature: any, index: number) => (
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
