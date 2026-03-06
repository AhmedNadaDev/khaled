import Link from "next/link";
import GradientButton from "../button/gradient-button";

export default function TechHeroCenteredWithCTA({
  techName,
  title,
  description,
}: {
  techName: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-[#000D08] bg-[url(https://api.builder.io/api/v1/image/assets/TEMP/63a0d3c584254e63bfde07dce27df4b67735c1c4?width=2880)] px-4 bg-blend-soft-light sm:px-8 lg:px-20 xl:px-20">
      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-4xl space-y-8 text-center sm:space-y-12 lg:space-y-16">
        {/* Tag */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-3 backdrop-blur-sm">
          <span className="font-montserrat text-lg font-bold text-emerald-300">
            {techName}
          </span>
          <span className="text-skincare-gray-25 font-montserrat text-lg font-bold">
            Assistant
          </span>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="font-oxanium text-skincare-gray-25 mx-auto max-w-2xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>

        {/* Supporting Text */}
        <p className="text-skincare-gray-100 font-montserrat mx-auto max-w-md text-lg leading-relaxed sm:text-xl">
          {description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-row"></div>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          {/* Primary Button */}
          <Link href={"/pricing"}>
            <GradientButton>Plans & Prices</GradientButton>
          </Link>
          <Link href="/demo-store">
            <button className="bg-nova-dark border-nova-border text-nova-text-light font-montserrat hover:bg-nova-dark/80 relative overflow-hidden rounded-full border-2 px-8 py-4 text-base font-bold transition-colors">
              Try Demo
              <div className="from-nova-border via-nova-text-gray to-nova-text-light nova-glow absolute right-4 bottom-0 left-4 h-3 bg-gradient-to-r"></div>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
