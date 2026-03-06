import GradientButton from "../button/gradient-button";
import Link from "next/link";

export default function TechHero({
  techName,
  title,
  description,
  dict,
  locale,
}: {
  techName?: string;
  title?: string;
  description?: string;
  dict?: {
    techHero?: {
      vto?: string;
      plansAndPrices?: string;
      tryDemo?: string;
    };
  };
  locale?: string;
}) {
  const isRTL = locale === "ar";
  return (
    <div className={`bg-nova-dark min-h-screen text-white`}>
      {/* Features Section */}
      <div className="relative flex min-h-screen w-full items-center justify-center px-4 sm:px-8">
        <div className="mx-auto w-full max-w-5xl pt-20 pb-12 sm:py-16 lg:py-20">
          <div className="flex flex-col items-center gap-8 sm:gap-12">
            {/* Heading and supporting text */}
            <div className="flex w-full flex-col items-center gap-5 sm:gap-8">
              {/* Heading and subheading */}
              <div className="flex w-full flex-col items-center gap-3 sm:gap-6">
                {/* Tag */}
                <div className="flex items-center justify-center gap-1 rounded-full bg-white/10 px-4 py-3 backdrop-blur-sm sm:gap-2 sm:px-6 sm:py-4">
                  <span className="nova-text-gradient font-montserrat text-base font-bold sm:text-lg">
                    {techName}
                  </span>
                  <span className="text-gray-25 font-montserrat text-base font-bold sm:text-lg">
                    {dict?.techHero?.vto || "VTO"}
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-gray-25 font-oxanium max-w-xs text-center text-2xl leading-tight font-bold tracking-tight sm:max-w-md sm:text-3xl md:max-w-lg md:text-4xl lg:max-w-[592px] lg:text-5xl lg:leading-[60px]">
                  {title}
                </h1>
              </div>

              {/* Supporting text */}
              <p className="font-montserrat max-w-2xl px-4 text-center text-lg leading-relaxed text-gray-100 sm:max-w-3xl sm:text-xl lg:max-w-[940px]">
                {description}
              </p>
            </div>

            {/* Navigation actions / Buttons */}
            <div className="flex flex-row gap-2 sm:gap-4">
              <Link
                href={`/pricing?type=${techName?.replace(/\s+/g, "")}`}
                className="flex-1 sm:w-auto"
              >
                <GradientButton size="sm" className="w-full whitespace-nowrap">
                  {dict?.techHero?.plansAndPrices || "Plans & Prices"}
                </GradientButton>
              </Link>
              <Link href="/demo-store" className="flex-1 sm:w-auto">
                <button className="bg-nova-dark border-nova-border text-nova-text-light font-montserrat hover:bg-nova-dark/80 relative flex min-h-[40px] w-full items-center justify-center overflow-hidden rounded-full border-2 px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors">
                  {dict?.techHero?.tryDemo || "Try Demo"}
                  <div className="from-nova-border via-nova-text-gray to-nova-text-light nova-glow absolute right-3 bottom-0 left-3 h-1.5 bg-gradient-to-r"></div>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
