import GradientButton from "@/components/button/gradient-button";
import Image from "next/image";
import Link from "next/link";
import NovaGatesNavbar from "@/components/nav/navbar";
import Tag from "@/components/Tag";

/**
 * Hero section dedicated to the AI Powered Assistant page.
 * Black background, image with mask and overlay, extra height, text pushed down.
 */
export default function AiPoweredAssistantHeroSection({
  withNavBar = true,
  withButtons = true,
  gateName,
  title,
  description,
  imageUrl,
  dict,
  locale,
}: {
  withNavBar?: boolean;
  withButtons?: boolean;
  gateName?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  dict?: any;
  locale?: string;
}) {
  const imageMaskStyle: React.CSSProperties = {
    maskImage:
      "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
    WebkitMaskImage:
      "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
    maskComposite: "intersect",
    WebkitMaskComposite: "source-in",
  };

  return (
    <div className="relative flex min-h-[120vh] flex-col bg-black">
      {imageUrl && (
        <div className="absolute inset-x-0 top-10 z-0 flex h-screen items-center justify-center overflow-hidden">
          <div className="relative h-full w-full" style={imageMaskStyle}>
            <Image
              src={imageUrl}
              alt="Hero section"
              fill
              className="object-contain object-center"
              sizes="100vw"
            />
          </div>
          <div
            className="absolute inset-0 z-[1]"
            style={{ backgroundColor: "#000D0866" }}
            aria-hidden
          />
        </div>
      )}

      {withNavBar && <NovaGatesNavbar dict={dict} locale={locale!} />}

      {/* Main Content */}
      <div
        id="main-bar"
        className="boxed-section relative z-10 flex flex-1 items-center justify-center pt-24 text-center sm:pt-36"
      >
        <div className="container justify-center justify-items-center space-y-8 self-end pb-12 sm:space-y-8">
          <Tag
            highlightLast
            highlightedText={gateName}
            normalText={locale === "ar" ? "بوابة" : "Gate"}
            solidColor="#51F7A1"
          />

          <div className="relative mb-5">
            <h1 className="font-oxanium text-2xl leading-tight font-semibold tracking-tight text-white sm:text-2xl md:text-2xl lg:text-4xl xl:text-4xl">
              {title}
            </h1>
          </div>

          <div className="w-[inherit] max-w-[1216px] justify-center">
            <p className="font-montserrat text-xl leading-7 font-normal text-[#F0F1F1] sm:text-xl sm:leading-8">
              {description}
            </p>
          </div>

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
