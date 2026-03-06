import GradientButton from "../button/gradient-button";
import Link from "next/link";
import Tag from "../Tag";

export default function TechCTA({
  techName,
  title,
  description,
  dict,
  locale,
  bgColor,
  className,
}: {
  className?: string;
  techName?: string;
  title?: string;
  description?: string;
  dict: {
    techCTA: {
      vto: string;
      title: string;
      description: string;
      plansAndPrices: string;
      tryDemo: string;
    };
  };
  locale: string;
  bgColor?: string;
}) {
  const isRTL = locale === "ar";

  const displayTitle =
    title || dict?.techCTA?.title || "Who is this technology built for?";

  const displayDescription =
    description ||
    dict?.techCTA?.description ||
    "Built for e-commerce platforms, product retailers, and brands across fashion, beauty, accessories and furniture who want to give customers an interactive, 3D view of products for more confident online shopping";

  return (
    <div
      className={`${className} relative flex w-full max-w-[1200px] items-center justify-center justify-self-center px-4 py-[48px] sm:px-8 ${isRTL ? "rtl" : "ltr"}`}
    >
      <style jsx>{`
        @keyframes strong-pulse {
          0% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.25) rotate(3deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
          }
        }
        .bg-strong-pulse {
          animation: strong-pulse 2s ease-in-out infinite;
          transform-origin: center center;
        }
      `}</style>
      <div className="container mx-auto w-full">
        <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-xl border border-white/40 bg-white/5 p-8 backdrop-blur-[35px] sm:gap-8 sm:p-12 lg:p-16">
          <div className="absolute inset-0 -z-20 h-full w-full overflow-hidden rounded-xl">
            <div
              className="bg-strong-pulse absolute inset-0 h-full w-full brightness-170"
              style={{
                backgroundImage: "url('/images/build-for-bg.png')",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }}
            />
          </div>

          {bgColor && (
            <div
              className="absolute inset-0 -z-10 rounded-xl"
              style={{
                backgroundColor: bgColor,
                opacity: 0.3,
                transform: isRTL ? "scaleX(-1)" : "scaleX(1)",
              }}
            />
          )}
          <div className="absolute inset-0 -z-10 rounded-xl bg-black/20" />

          <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-4 sm:gap-5">
            <Tag highlightedText={techName} normalText={dict.techCTA.vto} /> 

            <h2 className="font-oxanium text-center text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {displayTitle}
            </h2>

            <p className="text-pink-light font-montserrat text-center text-lg leading-relaxed sm:text-xl">
              {displayDescription}
            </p>
          </div>

          <div className="relative z-10 flex w-full max-w-md items-center justify-center gap-3 sm:max-w-none sm:gap-4">
            <Link href={`/pricing?type=${techName?.replace(/\s+/g, "")}`} className="flex-1 sm:flex-none">
              <GradientButton variant="orange" className="hidden sm:block">
                {dict?.techCTA?.plansAndPrices || "Plans & Prices"}
              </GradientButton>
              <GradientButton variant="orange" size="sm" className="sm:hidden" fullWidth>
                {dict?.techCTA?.plansAndPrices || "Plans & Prices"}
              </GradientButton>
            </Link>
            <Link href="/demo-store" className="flex-1 sm:flex-none">
              <div className="absolute right-4 bottom-0 left-4 h-3 bg-gradient-to-r"></div>
              <GradientButton variant="gradient1" className="hidden sm:block">
                {dict?.techCTA?.tryDemo || "Try Demo"}
              </GradientButton>
              <GradientButton variant="gradient1" size="sm" className="sm:hidden" fullWidth>
                {dict?.techCTA?.tryDemo || "Try Demo"}
              </GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
