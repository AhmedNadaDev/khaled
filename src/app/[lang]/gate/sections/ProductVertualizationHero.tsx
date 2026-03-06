import GradientButton from "@/components/button/gradient-button";
import Image from "next/image";
import Link from "next/link";
import NovaGatesNavbar from "@/components/nav/navbar";

export default function ProductVertualizationHero({
  gateName,
  title,
  description,
  imageUrl,
  dict,
  locale,
  suiteName,
  vto = "Gate",
}: {
  gateName?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  dict?: any;
  locale?: string;
  suiteName?: string;
  vto?: string;
}) {
  // Check if this is AR Home to apply red filter
  const isARHome = gateName === "AR Home";

  return (
    <>
      <NovaGatesNavbar dict={dict} locale={locale} />
      {/* Main Content */}
      <div
        dir={locale === "en" ? "ltr" : "rtl"}
        id="main-bar"
        className="boxed-section relative z-10 mb-4 flex h-auto max-w-[1200px] flex-col items-center justify-center gap-8 px-4 py-8 lg:h-[546px] lg:flex-row lg:gap-12 lg:p-0"
      >
        <div
          className={`${locale === "en" ? "text-left" : "text-right"} flex max-w-6xl flex-col items-center space-y-5`}
        >
          {/* Badge and Heading */}
          <div>
            {/* Tech Gates Badge */}
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-3xl border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-md sm:mb-0">
              {locale === "ar" ? (
                <>
                  <span className="font-sans text-sm font-medium text-white/90">
                    {vto}
                  </span>
                  <span className="bg-[#FF3EE7] bg-clip-text font-sans text-sm font-semibold text-transparent">
                    {gateName}
                  </span>
                </>
              ) : (
                <>
                  <span className="bg-[#FF3EE7] bg-clip-text font-sans text-sm font-semibold text-transparent">
                    {gateName}
                  </span>
                  <span className="font-sans text-sm font-medium text-white/90">
                    {vto}
                  </span>
                </>
              )}
            </div>

            {/* Main Heading */}
            <div className="relative">
              <p className="font-oxanium text-2xl leading-tight font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl lg:leading-tight">
                {title}
              </p>
              <div
                className="absolute -top-10 -right-40 hidden h-3 w-40 -rotate-90 transform blur-xl xl:block"
                style={{
                  background:
                    "linear-gradient(90deg, #441525, #5a1d2e, #3d1221)",
                }}
              ></div>
            </div>
          </div>

          {/* Subtext */}
          <div className="max-w-3xl">
            <p className="font-oxanium text-sm leading-7 text-white/70 sm:text-lg sm:leading-8 sm:text-white lg:text-2xl">
              {description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex w-full max-w-[300px] flex-row gap-4 sm:w-auto sm:max-w-none">
            <Link
              href={`/pricing?type=${suiteName}`}
              className="w-full flex-1 sm:w-auto sm:flex-none"
            >
              <GradientButton
                variant="orange"
                className="hidden w-full sm:block sm:w-auto"
              >
                {dict?.arHome?.hero?.plansButton ?? "Plans & Prices"}
              </GradientButton>
              <GradientButton
                variant="orange"
                size="sm"
                className="w-full sm:hidden sm:w-auto"
                fullWidth
              >
                {dict?.arHome?.hero?.plansButton ?? "Plans & Prices"}
              </GradientButton>
            </Link>
            <Link
              href="/demo-store"
              className="w-full flex-1 sm:w-auto sm:flex-none"
            >
              <GradientButton
                variant="gradient1"
                size="lg"
                className="mx-auto hidden sm:block sm:w-auto"
              >
                {dict?.arHome?.hero?.tryDemoButton ?? "Try Demo"}
              </GradientButton>
              <GradientButton
                variant="gradient1"
                size="sm"
                className="mx-auto sm:hidden sm:w-auto"
                fullWidth
              >
                {dict?.arHome?.hero?.tryDemoButton ?? "Try Demo"}
              </GradientButton>
            </Link>
          </div>
        </div>

        <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[400px] lg:h-full lg:w-full">
          <Image
            src={imageUrl!}
            alt={gateName!}
            fill
            className="rounded-[16px] object-cover"
            priority
          />
        </div>
      </div>
    </>
  );
}
