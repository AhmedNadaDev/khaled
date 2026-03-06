"use client";

import React, { useState } from "react";

interface GradientButtonProps {
  children?: React.ReactNode;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  minWidth?: string | number;
  maxWidth?: string | number;
  width?: string | number;
  variant?:
  | "solid"
  | "glow"
  | "orange"
  | "gradient1"
  | "gradient2"
  | "gradient3"
  | "gradient-maroon"
  | "blue"
  | "explore"
  | "explore-tech"
  | "explore-app"
  | "how-it-works"
  | "trial-button";
  icon?: React.ReactNode;
}

const GradientButton: React.FC<GradientButtonProps> = ({
  children = "Try Demo",
  onClick,
  size = "md",
  disabled = false,
  className = "",
  fullWidth = false,
  minWidth,
  maxWidth,
  width,
  variant = "solid",
  icon,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const sizes = {
    xs: "px-4 py-1.5 text-xs",
    sm: "px-6 py-2 text-sm",
    md: "px-9 py-3 text-base",
    lg: "px-12 py-3 text-lg",
    xl: "px-20 py-2 text-lg",
  };

  const currentSize = sizes[size];

  const dimensionStyles: React.CSSProperties = {
    width: width,
    minWidth: minWidth,
    maxWidth: maxWidth,
  };

  const widthClasses = width ? "" : fullWidth ? "w-full" : "w-fit";

  // Trial Button variant
  if (variant === "trial-button") {
    return (
      <div
        className={`relative ${widthClasses} ${className}`}
        style={dimensionStyles}
      >
        {/* Wrapper for the border gradient effect */}
        <div className="relative rounded-full p-[1px]" style={{
          background: "linear-gradient(180deg,#0B111D 30%, #94969C 100%, #FAFAFA 50%, #94969C 100%, #61646C 100%)",
        }}>
          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
            disabled={disabled}
            className={`relative flex w-full items-center justify-center gap-2 rounded-full bg-[#1A2332] px-8 py-3.5 font-montserrat text-base font-semibold text-white transition-all duration-200 hover:bg-[#1F2937] active:scale-[0.98]`}
            style={{
              boxShadow:
                "0px 1px 2px rgba(16, 24, 40, 0.05), inset 0px 0px 0px 1px rgba(16, 24, 40, 0.18), inset 0px -2px 0px rgba(16, 24, 40, 0.05)",
            }}
          >
            {icon && <span>{icon}</span>}
            <span>{children}</span>
          </button>
        </div>
      </div>
    );
  }

  // Specialized variants that don't follow the standard "bulb" logic
  if (variant === "explore") {
    return (
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        disabled={disabled}
        style={dimensionStyles}
        className={`flex shrink-0 items-center justify-center gap-[2px] rounded-[25px] border border-white/10 bg-white/20 px-2.5 py-0.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-colors ${className}`}
      >
        {icon && icon}
        <span
          className="font-montserrat text-sm font-medium"
          style={{
            background:
              "linear-gradient(90deg, #4AFF35 0%, #32FE6F 23%, #18FEAD 50%, #08FED5 70%, #02FEE4 80%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontSize: "14px",
            lineHeight: "20px",
          }}
        >
          {children}
        </span>
      </button>
    );
  }

  if (variant === "how-it-works") {
    return (
      <div
        className={`group relative flex overflow-hidden rounded-full bg-gradient-to-b from-[#141414] via-[#141414] to-gray-400 p-[1px] hover:cursor-pointer ${widthClasses} ${className}`}
        style={dimensionStyles}
      >
        <button
          onClick={onClick}
          disabled={disabled}
          className={`relative z-10 flex h-full w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B111D] px-6 py-2.5 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-[#0B111D]/[0.8]`}
        >
          {icon && <span>{icon}</span>}
          <span>{children}</span>
        </button>
        <div className="absolute bottom-0 left-1/2 h-[2px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-white to-transparent opacity-70 blur-[1px]"></div>
        <div className="absolute bottom-0 left-1/2 h-4 w-1/3 -translate-x-1/2 bg-gradient-to-b from-transparent to-white/20 blur-md"></div>
      </div>
    );
  }

  if (variant === "glow") {
    return (
      <div
        className={`relative ${fullWidth ? "w-full" : "w-fit"} ${className}`}
        style={{ borderRadius: "999px", ...dimensionStyles }}
      >
        <div
          style={{
            borderRadius: "999px",
            padding: "2px",
            background: `linear-gradient(180deg, #0a3d2e 0%, #0a3d2e 50%, #18FEAD 75%, #02FEE4 100%)`,
            position: "relative",
            zIndex: 1,
          }}
        >
          <button
            className={`font-montserrat relative cursor-pointer rounded-full font-semibold whitespace-nowrap text-white transition-all hover:brightness-110 ${currentSize} ${fullWidth ? "w-full" : "w-fit"}`}
            onClick={onClick}
            disabled={disabled}
            style={{
              borderRadius: "999px",
              background: "#0a3d2e",
              border: "none",
            }}
          >
            {children}
          </button>
        </div>
      </div>
    );
  }

  const bulbGreen =
    "linear-gradient(90deg, #4AFF35 0%, #32FE6F 23%, #18FEAD 50%, #08FED5 70%, #02FEE4 80%)";
  const bulbPink =
    "linear-gradient(90deg, #A44C5C 0%, #EC4899 50%, #74273D 100%)";

  const maroonGradient =
    "linear-gradient(90deg, #74273D, #A44C5C, #EC4899, #9E2D4F)";
  const standardGradients = {
    gradient1:
      "linear-gradient(90deg, #A44C58, #D35107, #F7EC6F, #7CF79D, #62B5D1)",
    gradient2:
      "linear-gradient(90deg, #4AFF35, #32FE6F, #18FEAD, #08FED5, #02FEE4)",
    maroon: maroonGradient,
  };

  type GradientConfig = {
    fillGradient: string;
    borderColor: string | null;
    bulb: string;
    bgColor?: string;
  };

  const config: Record<string, GradientConfig> = {
    orange: {
      fillGradient: "#FF5C00",
      borderColor: "#FF5C00",
      bulb: bulbGreen,
      bgColor: "#0D0009",
    },
    solid: {
      fillGradient: "linear-gradient(90deg, #FF8C42, #FFD700, #7FD858)",
      borderColor: "#7FD858",
      bulb: bulbGreen,
      bgColor: "#0D0009",
    },
    gradient1: {
      fillGradient: standardGradients.gradient1,
      borderColor: null,
      bulb: bulbGreen,
      bgColor: "#0D0009",
    },
    gradient2: {
      fillGradient: standardGradients.gradient2,
      borderColor: null,
      bulb: bulbGreen,
      bgColor: "#0D0009",
    },
    "gradient-maroon": {
      fillGradient: standardGradients.maroon,
      borderColor: null,
      bulb: bulbPink,
      bgColor: "#17050B",
    },
    blue: {
      fillGradient: "linear-gradient(90deg, #2323FF, #4D4DFF)",
      borderColor: null,
      bulb: bulbGreen,
      bgColor: "#0D0009",
    },
    "explore-tech": {
      fillGradient: "linear-gradient(90deg, #059669, #10b981)",
      borderColor: "#10b981",
      bulb: bulbGreen,
      bgColor: "#0e1727",
    },
    "explore-app": {
      fillGradient: "linear-gradient(90deg, #4AFF35, #32FE6F, #18FEAD, #08FED5, #02FEE4)",
      borderColor: "#4AFF35",
      bulb: bulbGreen,
      bgColor: "#0D0009",
    },
  };

  const currentConfig = (config[variant as string] || config.solid) as GradientConfig;
  const isGradientVariant = [
    "gradient1",
    "gradient2",
    "gradient-maroon",
    "blue",
    "explore-app",
  ].includes(variant);

  const activeBackground = isHovered
    ? currentConfig.fillGradient
    : currentConfig.bgColor || "#0D0009";

  const minWidthClasses = minWidth ? "" : "min-w-[100px] sm:min-w-[150px] md:min-w-[200px]";

  return (
    <div
      className={`relative ${widthClasses} ${className}`}
      style={dimensionStyles}
    >
      {/* 3D Offset Shadow (Visible when not hovered) */}
      {isGradientVariant && (
        <div
          className="absolute inset-0 rounded-full transition-all duration-300"
          style={{
            background: currentConfig.fillGradient,
            opacity: isHovered ? 0 : 1,
            transform: "translateY(4px)",
            zIndex: 0,
          }}
        />
      )}

      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        disabled={disabled}
        className={`font-montserrat relative z-10 cursor-pointer overflow-hidden rounded-full font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.98] ${minWidthClasses} ${currentSize} ${widthClasses}`}
        style={{
          color: "white",
          background: activeBackground,
          border: "none",
          boxShadow: isHovered
            ? "0px 4px 12px rgba(0,0,0,0.2)"
            : currentConfig.borderColor
              ? `0px 4px 0px 0px ${currentConfig.borderColor}`
              : "none",
          transform: isHovered ? "translateY(2px)" : "translateY(0px)",
          ...dimensionStyles,
        }}
      >
        {/* Glow Bulb at the bottom */}
        <div
          className="pointer-events-none absolute transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0 : 1,
            width: "108px",
            height: "12px",
            left: "50%",
            bottom: "0px",
            transform: "translateX(-50%) scaleY(-1)",
            background: currentConfig.bulb,
            filter: "blur(20px)",
            zIndex: 0,
          }}
        />

        <div className="relative z-20 flex items-center justify-center gap-2">
          {icon && <span>{icon}</span>}
          <span>{children}</span>
        </div>
      </button>
    </div>
  );
};

export default GradientButton;
