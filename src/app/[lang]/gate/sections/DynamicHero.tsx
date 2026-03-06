import GradientButton from "@/components/button/gradient-button";
import Image from "next/image";
import Link from "next/link";

// import NovaGatesNavbar from "@/components/nav/navbar";

export default function DynamicHero({
  gateName,
  gateType,
  gateColor,
  title,
  description,
  imageUrl,
  dict,
  locale,
  bgImage,
  hubName,
}: {
  gateName?: string;
  gateType?: string;
  gateColor?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  dict?: any;
  locale?: string;
  bgImage?: string;
  hubName?: string; 
}) {
  // Check if this is AR Home to apply red filter
  const isARHome = gateName === "AR Home";

  return (
    <>
      {/* <NovaGatesNavbar dict={dict} /> */}
      {/* Main Content */}
      <div
        id="main-bar"
        className="boxed-section relative z-10 flex flex-col-reverse lg:flex-row h-[500px]  sm:pt-10 justify-center gap-12 overflow-hidden"
        style={{ backgroundImage: bgImage ? `url('${bgImage}')` : "none" }}
      >
        <div className="max-w-[710px] flex-1 space-y-6">
          {/* Badge and Heading */}
          <div className="flex flex-col gap-3">
            {/* Tech Gates Badge */}
            <div className="inline-flex w-fit items-center gap-1.5 rounded-3xl border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-md">
              <span
                className="font-semebold bg-clip-text font-sans text-sm font-semibold text-transparent"
                style={{ backgroundColor: gateColor || "#fff" }}
              >
                {gateName}
              </span>
              <span className="font-sans text-sm font-medium text-white/90">
                {gateType}
              </span>
            </div>

            {/* Main Heading */}
            <div className="relative">
              <p className="font-oxanium font-bold text-2xl leading-tight tracking-tight text-white sm:text-4xl">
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
          <div className="max-w-xl max-h-2xl">
            <p className="font-oxanium font-light text-sm sm:text-lg leading-7 text-white sm:leading-8 lg:text-lg">
              {description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 rtl:gap-2 flex-row">
            <Link href={`/pricing?type=${hubName?.replace(/\s+/g, "")}`} className="flex-1 sm:flex-none">
              <GradientButton variant="orange" size="lg" className="hidden sm:block">
                {dict?.arHome?.hero?.plansButton ?? "Plans & Prices"}
              </GradientButton>
              <GradientButton variant="orange" size="sm" className="sm:hidden" fullWidth>
                {dict?.arHome?.hero?.plansButton ?? "Plans & Prices"}
              </GradientButton>
            </Link>
            <Link href="/demo-store" className="flex-1 sm:flex-none">
              <div className="absolute right-4 bottom-0 left-4 h-3 bg-gradient-to-r"></div>
              <GradientButton variant="gradient1" size="lg" className="hidden sm:block">
                {dict?.arHome?.hero?.tryDemoButton ?? "Try Demo"}
              </GradientButton>
              <GradientButton variant="gradient1" size="sm" className="sm:hidden" fullWidth>
                {dict?.arHome?.hero?.tryDemoButton ?? "Try Demo"}
              </GradientButton>
            </Link>
          </div>
        </div>
        {/* <div
          className="bg-hero-bg relative flex min-h-screen flex-col bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${imageUrl}')`,
            ...(isARHome && {
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 90%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 0%, black 90%, transparent 100%)",
            }),
          }}
        >
          <Image src={imageUrl!} alt={gateName!} width={600} height={600} />
        </div> */}
        <div className="relative flex max-h-[340px] max-w-[504px] flex-1 items-center justify-center rounded-[8px]">
          <Image
            src={imageUrl!}
            alt={gateName!}
            fill
            className="rounded-[8px] [mask-image:radial-gradient(circle_at_center,black_25%,transparent_100%)]"
          />
        </div>

        {/* Bottom Gradient */}
        {/* <div
          className="absolute right-0 bottom-0 left-0 z-0 h-40 bg-gradient-to-t to-transparent"
          style={{
            background: isARHome
              ? "linear-gradient(to top, #000000 0%, transparent 100%)"
              : "linear-gradient(to top, #0C111D 0%, transparent 100%)",
          }}
        ></div> */}
      </div>
    </>
  );
}
