import type { FC } from "react";
import GradientButton from "./button/gradient-button";
import Link from "next/link";

interface PricingCardProps {
  planName: string;
  price?: string;
  pricePer?: string;
  buttonText: string;
  showTrial?: boolean;
  onGetStarted?: (mode: string) => void;
  isLoggedIn?: boolean;
  trialText?: string;
  priceDescription?: string;
  isEnterprise?: boolean;
  currency?: string;
}

export const PricingCard: FC<PricingCardProps> = ({
  planName,
  price,
  pricePer,
  buttonText,
  showTrial = true,
  onGetStarted,
  isLoggedIn = false,
  trialText,
  priceDescription,
  isEnterprise,
  currency = "$",
}) => {
  const isEnterprisePlan = isEnterprise || planName === "Enterprise";

  const handleGetStarted = () => {
    const mode = isLoggedIn ? "login" : "register";
    onGetStarted?.(mode);
  };

  return (
    <div className="shadow-card-glow font-oxanium flex w-full min-w-68 flex-col items-center justify-between overflow-hidden rounded-lg border border-gray-700/50 lg:w-auto">
      {/* Plan Name */}
      <div className="w-full border-b border-white py-4 text-center text-xl font-semibold text-white md:text-3xl">
        {planName}
      </div>

      {/* Price Section */}
      <div className="mt-8 mb-8 flex flex-col items-center text-white">
        {isEnterprisePlan ? (
          <span className="mb-2 text-3xl font-bold">
            {priceDescription || "All Inclusive Plan"}
          </span>
        ) : (
          <>
            <div>
              <span className="text-4xl font-bold lg:text-5xl">
                {currency}
                {price}
              </span>
              <span className="inline-block translate-y-2 text-sm text-[#ffffff80] md:text-base">
                /{pricePer}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="w-full space-y-3 px-6 py-6 text-sm">
        {/* Get Started Button */}
        <GradientButton
          fullWidth
          variant="gradient2"
          onClick={handleGetStarted}
        >
          {buttonText}
        </GradientButton>

        {/* 14 Days Free Trial */}
        {showTrial && (
          <Link href="/contact">
            <GradientButton variant="trial-button" fullWidth>
              {trialText || "14 Days Free Trial"}
            </GradientButton>
          </Link>
        )}
      </div>
    </div>
  );
};
