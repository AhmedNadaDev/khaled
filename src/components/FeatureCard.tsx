import Image from "next/image";

interface FeatureCardProps {
  img: string;
  color: string;
  title: string;
  description: string;
  index?: number;
}

export const FeatureCard = ({
  img,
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
          boxShadow: `inset 0 1px 0 0 rgba(255, 255, 255, 0.05), inset 0 0 0 0 ${color}`,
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

        {/* ICON CONTAINER - Size: 16 (64px) */}
        <div className="relative mb-5 flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          {/* Pulsing Background Glow Icon - Size: 8 (32px) */}
          {img && (
            <div
              className="animate-on-off absolute h-8 w-8 blur-[8px]"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Image
                src={img}
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-contain"
                style={{
                  filter: `drop-shadow(0 0 4px ${color})`,
                }}
              />
            </div>
          )}

          {/* Foreground Icon - Size: 8 (32px) */}
          {img && (
            <div
              className="animate-on-off relative z-10 h-8 w-8 drop-shadow-lg"
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              <Image
                src={img}
                alt={title}
                width={32}
                height={32}
                className="h-full w-full object-contain"
                style={{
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
              fontSize: "20px",
              lineHeight: "30px",
              color: "#FAFAFA",
            }}
          >
            {title}
          </h3>
          <p
            className="font-montserrat pb-6 font-normal"
            style={{
              fontSize: "16px",
              lineHeight: "24px",
              color: "#FFFFFF80",
            }}
          >
            {description}
          </p>
        </div>

        <div
          className="absolute right-3 bottom-0 left-3 h-px"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px 2px ${color}`,
            backdropFilter: "blur(80px)",
          }}
        />

        <div
          className="pointer-events-none absolute right-6 bottom-0 left-6 h-28 blur-[60px]"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 100%, ${color}, transparent)`,
            opacity: 0.35,
          }}
        />

        <div
          className="pointer-events-none absolute -bottom-8 left-1/2 h-20 w-[120%] -translate-x-1/2 blur-[80px]"
          style={{
            backgroundColor: color,
            opacity: 0.2,
          }}
        />
      </div>
    </>
  );
};
