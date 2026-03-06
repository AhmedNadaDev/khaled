"use client";

import GradientButton from "@/components/button/gradient-button";
import { useRouter } from "next/navigation";

interface FeatureItem {
  title: string;
  desc: string;
}

interface FeatureCardProps {
  title: string;
  features: FeatureItem[];
  isAr: boolean;
  imgPath: string;
  path?: string; // --- UPDATED: Added optional path prop
}

// --- Icons (Unchanged) ---
const CheckIcon = ({ size = 24 }: { size?: number }) => {
  const gradientId = `check-gradient-${Math.random().toString(36).substr(2, 9)}`;
  const clipId = `check-clip-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="2"
          y1="12"
          x2="22"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4AFF35" />
          <stop offset="0.23" stopColor="#32FE6F" />
          <stop offset="0.5" stopColor="#18FEAD" />
          <stop offset="0.7" stopColor="#08FED5" />
          <stop offset="0.8" stopColor="#02FEE4" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" fill="white" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 12L10.5 15L16.5 9"
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

const FeatureCard = ({
  title,
  features,
  isAr,
  imgPath,
  path,
}: FeatureCardProps) => {
  const router = useRouter();

  // --- UPDATED: Handle Card Navigation ---
  const handleNavigation = () => {
    if (path) {
      router.push(path);
    }
  };

  const direction = isAr ? "bg-gradient-to-l" : "bg-gradient-to-r";
  const defaultColors = "from-[#02FEE4] via-[#18FEAD] to-[#4AFF35]";
  const hoverColors =
    "group-hover:from-[#00F0FF] group-hover:via-[#0099FF] group-hover:to-[#0033FF]";

  const neonGradientClass = `${direction} ${defaultColors} ${hoverColors}`;

  return (
    <div
      onClick={handleNavigation} // --- UPDATED: Click triggers navigation
      className="group relative flex h-full w-full cursor-pointer flex-col gap-8 overflow-hidden rounded-2xl border border-white/5 bg-[#0C111D]/30 px-4 py-8 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#0077FF]/80 hover:shadow-[0_0_40px_-10px_rgba(0,119,255,0.6)]"
    >
      {/* Top Blur Bar */}
      <div
        className={`pointer-events-none absolute -top-1 right-0 left-0 z-10 h-[12px] w-full opacity-50 blur-[8px] ${neonGradientClass}`}
      />
      {/* Top Sharp Line */}
      <div
        className={`absolute top-0 right-0 left-0 z-20 h-[2px] w-full ${neonGradientClass}`}
      />

      <div className="z-10 flex flex-1 flex-col gap-6">
        <div
          className="h-[269px] w-full shrink-0 rounded-lg border border-white/10 bg-cover bg-center opacity-90"
          style={{
            backgroundImage: `url(${"/images/checker.png" || imgPath})`,
          }}
        />

        <h3
          className={`${
            isAr ? "font-sans" : "font-['Oxanium']"
          } text-2xl font-semibold text-[#FAFAFA] sm:text-white capitalize drop-shadow-[0_0_10px_rgba(24,254,173,0.3)]`}
        >
          {title}
        </h3>

        <div className="flex flex-col gap-4">
          {features.map((feature: any, idx: number) => (
            <div key={idx} className="flex w-full flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <div className="text-[#18FEAD] drop-shadow-[0_0_8px_rgba(24,254,173,0.5)]">
                  <CheckIcon />
                </div>
                <span
                  className={`${
                    isAr ? "font-sans" : "font-['Montserrat']"
                  } text-base font-medium text-gray-100`}
                >
                  {feature.title}
                </span>
              </div>
              <p
                className={`${
                  isAr ? "sm:pr-[34px] font-sans" : "sm:pl-[34px] font-['Montserrat']"
                } text-sm leading-relaxed font-normal text-gray-400`}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="z-10 mt-auto flex items-center justify-center gap-4 pt-4">
        {/* The 'Try Demo' button naturally bubbles up to the parent div's click handler, 
            so clicking this ALSO triggers handleNavigation. */}
        <GradientButton variant="gradient1" className="hidden min-[450px]:block">
          {isAr ? "جرب العرض" : "Try Demo"}
        </GradientButton>
        <GradientButton variant="gradient1" size="sm" className="min-[450px]:hidden flex-1" fullWidth>
          {isAr ? "جرب العرض" : "Try Demo"}
        </GradientButton>

        {/* Prevent packages click from triggering the path navigation */}
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="flex-1 min-[450px]:flex-none"
        >
          <GradientButton variant="gradient2" className="hidden min-[450px]:block">
            {isAr ? "الباقات" : "Packages"}
          </GradientButton>
          <GradientButton variant="gradient2" size="sm" className="min-[450px]:hidden" fullWidth>
            {isAr ? "الباقات" : "Packages"}
          </GradientButton>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
