import Link from "next/link";
import GradientButton from "../button/gradient-button";

interface GlobalSuiteHeroProps {
  suiteName?: string | React.ReactNode;
  title?: string;
  description?: string;
  backgroundImage: string;
  dict?: any;
  locale?: string;
  containerClassName?: string;
  backgroundClassName?: string;
  contentWrapperClassName?: string;
  suiteNameClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  buttonContainerClassName?: string;
  showButtons?: boolean;
  showFadeEffect?: boolean;
  fadeEffectClassName?: string;
  customButtons?: React.ReactNode;
  customContent?: React.ReactNode;
}

export default function GlobalSuiteHero({
  suiteName,
  title,
  description,
  backgroundImage,
  dict,
  locale,
  containerClassName = "relative overflow-hidden bg-black pt-20 pb-20 sm:py-20 lg:py-24 boxed-section",
  backgroundClassName = "absolute inset-0 bg-cover bg-center bg-no-repeat",
  contentWrapperClassName = "relative z-10 mx-auto mt-30 max-w-4xl",
  suiteNameClassName = "mx-auto inline-flex items-center gap-2 rounded-full border bg-[#C2406B]/10 px-4 py-2 backdrop-blur",
  titleClassName = "font-oxanium text-3xl leading-tight font-semibold text-white sm:text-4xl lg:text-5xl max-w-xl flex justify-center items-center mx-auto",
  descriptionClassName = "font-montserrat text-base font-semibold leading-relaxed text-white sm:text-lg md:text-xl",
  buttonContainerClassName,
  showButtons = true,
  showFadeEffect = true,
  fadeEffectClassName = "absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black to-transparent",
  customButtons,
  customContent,
}: GlobalSuiteHeroProps) {
  const isRTL = locale === "ar";

  return (
    <section className={containerClassName}>
      {/* Background Image */}
      <div
        className={backgroundClassName}
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      ></div>

      {/* Fade Effect Bottom */}
      {showFadeEffect && (
        <div className={fadeEffectClassName}></div>
      )}

      <div className={contentWrapperClassName}>
        <div className={`space-y-6 text-center`}>
          {suiteName && (
            <div className={suiteNameClassName}>
              <span className="font-oxanium text-[#C2406B] text-lg font-semibold">
                {suiteName}
              </span>
            </div>
          )}

          {title && (
            <h1 className={titleClassName}>
              {title}
            </h1>
          )}

          {description && (
            <p className={descriptionClassName}>
              {description}
            </p>
          )}

          {/* Custom Content Slot */}
          {customContent}

          {/* Buttons */}
          {showButtons && (
            customButtons || (
              <div
                className={
                  buttonContainerClassName ||
                  `max-w-[336px] mx-auto md:max-w-auto flex ${isRTL ? "flex-row-reverse" : "flex-row"} justify-center gap-2 sm:gap-4`
                }
              >
                <Link href="/pricing" className="flex-1 md:flex-none">
                  <GradientButton
                    variant="orange"
                    size="md"
                    className="w-full whitespace-nowrap hidden sm:block"
                  >
                    {dict?.techHero?.plansAndPrices || "Plans & Prices"}
                  </GradientButton>
                  <GradientButton
                    variant="orange"
                    size="sm"
                    className="w-full whitespace-nowrap sm:hidden"
                    fullWidth
                  >
                    {dict?.techHero?.plansAndPrices || "Plans & Prices"}
                  </GradientButton>
                </Link>
                <Link href="/demo-store" className="flex-1 md:flex-none">
                  <GradientButton variant="gradient1" size="md" className="w-full rounded-full text-sm whitespace-nowrap transition-colors hidden sm:block">
                    {dict?.hubHero?.tryDemo || "Try Demo"}
                  </GradientButton>
                  <GradientButton variant="gradient1" size="sm" className="w-full rounded-full text-sm whitespace-nowrap transition-colors sm:hidden" fullWidth>
                    {dict?.hubHero?.tryDemo || "Try Demo"}
                  </GradientButton>
                </Link>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
