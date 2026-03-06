import GradientButton from "@/components/button/gradient-button";
import Link from "next/link";
import NovaGatesNavbar from "@/components/nav/navbar";
import Tag from "@/components/Tag";

export default function HeroGateSection({
  gateName,
  title,
  description,
  imageUrl,
  dict,
  locale,
}: {
  gateName?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  dict?: any;
  locale?: string;
}) {
  const isARHome = gateName === "AR Home";

  return (
    <div
      className="bg-hero-bg relative flex h-[500px] sm:min-h-screen flex-col bg-cover bg-center bg-no-repeat"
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
      <NovaGatesNavbar dict={dict} locale={locale} />
      {/* Main Content */}
      <div
        id="main-bar"
        className="boxed-section relative z-10 flex flex-1 items-center overflow-hidden"
      >
        <div className="max-w-6xl space-y-8 sm:space-y-12">
          {/* Badge and Heading */}
          <div className="mb-5 sm:mb-8 space-y-4 sm:space-y-6">
            {/* Tech Gates Badge */}
            <Tag
              solidColor="#E284AA"
              highlightedText={gateName || "Tech"}
              normalText={locale === "ar" ? "بوابة" : "Gate"}
            />

            {/* Main Heading */}
            <div className="relative">
              <h1 className="font-oxanium text-2xl leading-tight font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {title}
              </h1>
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
          <div className="max-w-[1216px]">
            <p className="font-oxanium text-sm sm:text-lg leading-7 font-medium text-white sm:leading-8 lg:text-2xl">
              {description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 rtl:gap-2 flex-row">
            <Link href={"/pricing"} className="flex-1 sm:flex-none">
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
      </div>

      {/* Bottom Gradient */}
      <div
        className="absolute right-0 bottom-0 left-0 z-0 h-40 bg-gradient-to-t to-transparent"
        style={{
          background: "linear-gradient(to top, #0d0306 0%, transparent 100%)",
        }}
      ></div>
    </div>
  );
}
