import GradientButton from "@/components/button/gradient-button";
import Image from "next/image";
import Link from "next/link";
import NovaGatesNavbar from "@/components/nav/navbar";
import Tag from "@/components/Tag";

export default function AiGateHeroSection({
  withNavBar = true,
  withButtons = true,
  gateName,
  title,
  description,
  gateType,
  imageUrl,
  dict,
  locale,
  gateColor,
  variantColor1,
  variantColor2,
  filterColor,
}: {
  withNavBar?: boolean;
  withButtons?: boolean;
  gateName?: string;
  title?: string;
  description?: string;
  gateType?: string;
  imageUrl?: string;
  dict?: any;
  locale?: string;
  gateColor?: string;
  filterColor?: string;
  variantColor1?:
    | "blue"
    | "orange"
    | "solid"
    | "glow"
    | "gradient1"
    | "gradient2"
    | "gradient3"
    | "explore"
    | "explore-tech"
    | "how-it-works"
    | undefined;
  variantColor2?:
    | "blue"
    | "orange"
    | "solid"
    | "glow"
    | "gradient1"
    | "gradient2"
    | "gradient3"
    | "explore"
    | "explore-tech"
    | "how-it-works"
    | undefined;
}) {
  return (
    <div
      className={`relative flex min-h-screen flex-col ${
        gateName === "AI Powered Assistant" ? "bg-[#000805]" : ""
      }`}
    >
      {imageUrl && (
        <div className="absolute inset-0 start-[10%] top-14 z-0 h-full max-w-[1200px]">
          <div className="absolute inset-0 z-2 bg-[#000D0866]" />

          <Image
            src={imageUrl}
            alt="Hero section background"
            layout="fill"
            objectFit="cover"
            objectPosition={
              gateName === "AI Powered Assistant" ? "center" : "20% top"
            }
            className="z-0"
          />
        </div>
      )}
      {filterColor && (
        <div
          className="absolute inset-0 z-[800]"
          style={{ backgroundColor: filterColor ? filterColor : "" }}
        ></div>
      )}

      {/* <div> </div> */}
      {withNavBar && <NovaGatesNavbar dict={dict} locale={locale!} />}

      {/* Main Content */}
      <div
        id="main-bar"
        className="boxed-section relative z-10 mt-auto -mb-20 flex flex-1 items-center justify-center text-center"
      >
        <div className="container justify-center justify-items-center space-y-8 self-end pb-20 sm:space-y-6">
          {/* Badge and Heading */}
          {/* Tech Gates Badge */}
          <Tag
            highlightLast
            highlightedText={gateName}
            normalText={locale === "ar" ? "بوابة" : "Gate"}
            solidColor="#00FF6A"
          />

          {/* Main Heading */}
          <div className="relative">
            <h1 className="font-oxanium text-2xl leading-tight font-semibold tracking-tight text-white sm:text-2xl md:text-2xl lg:text-4xl xl:text-4xl">
              {title}
            </h1>
          </div>

          {/* Subtext */}
          <div className="w-[inherit] max-w-[1216px] justify-center">
            <p className="font-montserrat text-xl leading-7 font-normal text-[#F0F1F1] sm:text-xl sm:leading-8">
              {description}
            </p>
          </div>

          {/* CTA Buttons */}
          {/* <div className="mt-8 hidden flex-col items-center justify-center gap-3 sm:mt-12 sm:flex-row sm:gap-4 md:flex">
            <Link href="/pricing">
              <GradientButton
                variant={variantColor1}
                className="hover:bg-vto-gradient-end/90 relative rounded-full px-6 py-2.5 text-sm font-bold sm:px-8 sm:py-3 sm:text-base"
              >
                {dict?.visualization?.hero?.plansButton ?? "Plans & Prices"}
                <div className="bg-vto-gradient absolute -bottom-1 left-1/2 h-2 w-4/5 -translate-x-1/2 transform opacity-70 blur-md sm:h-3"></div>
              </GradientButton>
            </Link>
            <Link href="/demo-store">
              <GradientButton
                variant={variantColor2 || "gradient1"}
                className="px-6 py-2.5 text-sm font-bold sm:px-8 sm:py-3 sm:text-base"
              >
                {dict?.visualization?.hero?.tryDemoButton ?? "Try Demo"}
              </GradientButton> */}
          {/* CTA Buttons */}
          {withButtons && (
            <div className="flex gap-4">
              <Link href="/demo-store">
                <div className="absolute right-4 bottom-0 left-4 h-3 bg-gradient-to-r"></div>
                <GradientButton
                  variant="gradient1"
                  size="lg"
                  className="hidden sm:block"
                >
                  {dict?.arHome?.hero?.tryDemoButton ?? "Try Demo"}
                </GradientButton>
                <GradientButton
                  variant="gradient1"
                  size="sm"
                  className="sm:hidden"
                >
                  {dict?.arHome?.hero?.tryDemoButton ?? "Try Demo"}
                </GradientButton>
              </Link>
              <Link href={"/contact"}>
                <GradientButton
                  variant="gradient2"
                  size="lg"
                  className="hidden sm:block"
                >
                  {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                </GradientButton>
                <GradientButton
                  variant="gradient2"
                  size="sm"
                  className="sm:hidden"
                >
                  {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                </GradientButton>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
