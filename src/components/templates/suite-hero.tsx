import GradientButton from "../button/gradient-button";
import Link from "next/link";
import Tag from "../Tag";
import React from "react";

export default function SuiteHero({
  suiteName,
  title,
  description,
  image = "/images/hub/1.gif",
  video,
  dict,
  locale,
  isSuite = true,
  showMedia = false,
  tagText = "VTO",
  isArGate = false,
  objectFit = "cover",
  useBackgroundImage = false,
  solidTagColor,
}: any) {
  const isRTL = locale === "ar";
  const suiteLabel = isRTL ? "جناح" : "Suite";
  const secondaryText = isSuite ? suiteLabel : tagText;

  // Translation with fallback
  const plansAndPricesText = dict?.techHero?.plansAndPrices ?? "Plans & Prices";
  const tryDemoText = dict?.techHero?.tryDemo ?? "Try Demo";

  const maskStyles: React.CSSProperties = {
    WebkitMaskImage:
      "linear-gradient(to top, transparent 0%, black 30%, black 70%, transparent 100%), linear-gradient(to left, transparent 0%, black 30%, black 70%, transparent 100%)",
    WebkitMaskComposite: "intersect",
    maskImage:
      "linear-gradient(to top, transparent 0%, black 30%, black 70%, transparent 100%), linear-gradient(to left, transparent 0%, black 30%, black 70%, transparent 100%)",
    maskComposite: "intersect",
  };

  const Buttons = () => (
    <>
      <Link
        href={`/pricing?type=${suiteName?.replace(/\s+/g, "")}`}
        className="flex-1 sm:flex-none"
      >
        <GradientButton variant="orange" size="md" className="hidden sm:block">
          {plansAndPricesText}
        </GradientButton>
        <GradientButton
          variant="orange"
          size="sm"
          className="sm:hidden"
          fullWidth
        >
          {plansAndPricesText}
        </GradientButton>
      </Link>

      <Link href="/demo-store" className="z-50 flex-1 sm:flex-none">
        <GradientButton
          variant="gradient1"
          className="ml-3 hidden sm:block"
          size="md"
        >
          {tryDemoText}
        </GradientButton>
        <GradientButton
          variant="gradient1"
          className="ml-3 sm:hidden"
          size="sm"
          fullWidth
        >
          {tryDemoText}
        </GradientButton>
      </Link>
    </>
  );

  return (
    <section
      className="relative z-10 overflow-hidden"
      style={isArGate ? { backgroundColor: "#110513" } : {}}
    >
      {/* MOBILE */}
      <div className="mx-auto lg:hidden">
        <div className="relative mb-8 flex w-full items-center justify-center">
          <MediaElementOriginal
            video={video}
            image={image}
            maskStyles={maskStyles}
            showFrame={showMedia}
          />
        </div>

        <div className="space-y-4 px-4 pb-6 text-center">
          <h1 className="font-oxanium relative text-2xl leading-tight font-semibold tracking-[-0.02em] capitalize sm:text-5xl lg:text-[60px] lg:leading-[72px]">
            {title}
          </h1>

          <p
            className={`text-white/70 sm:text-nova-text-light font-montserrat relative space-y-[20px] text-sm sm:text-[20px] leading-[30px] ${isSuite ? "font-medium" : "font-normal"
              }`}
          >
            {description}
          </p>

          <div className="flex justify-center gap-2">
            <Buttons />
          </div>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="mx-auto hidden min-h-[700px] lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-[78px]">
        <div className="space-y-8 lg:col-span-6">
          <Tag
            normalText={secondaryText}
            highlightedText={suiteName || ""}
            highlightLast
          />
          <h1 className="font-oxanium relative text-xl leading-normal font-semibold capitalize lg:text-4xl">
            {title}
          </h1>

          <p
            className={`text-nova-text-light font-montserrat relative space-y-[20px] text-base leading-[30px] md:text-xl ${
              isSuite ? "font-medium" : "font-normal"
            }`}
          >
            {description}
          </p>

          <div className="flex gap-2">
            <Buttons />
          </div>
        </div>
        <div className="flex items-center justify-center lg:col-span-6">
          <MediaElementOriginal
            video={video}
            image={image}
            maskStyles={maskStyles}
            showFrame={showMedia}
          />
        </div>
      </div>
    </section>
  );
}

/* MEDIA COMPONENT */

function MediaElementOriginal({
  video,
  image,
  maskStyles,
  showFrame = false,
}: {
  video?: string;
  image?: string;
  maskStyles?: React.CSSProperties;
  showFrame?: boolean;
}) {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="relative aspect-square w-full max-w-[400px] sm:max-w-[500px] lg:max-w-[500px]">
        {showFrame && (
          <img
            src="/images/img-container.jpg"
            alt="Carousel Frame"
            className={`h-full w-full object-contain  `}
            style={maskStyles}
          />
        )}

        {video ? (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 h-[67%] w-[67%] -translate-x-1/2 -translate-y-1/2 object-contain"
            style={maskStyles}
          />
        ) : image ? (
          <img
            src={image}
            alt="Hero Media"

            className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 object-contain"
            style={maskStyles}
          />
        ) : null}
      </div>
    </div>
  );
}
