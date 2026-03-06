import React from "react";

interface FooterButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  size?: "xs" | "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const FooterButton: React.FC<FooterButtonProps> = ({
  children = "Developer portal",
  onClick,
  size = "md",
  disabled = false,
  className = "",
  fullWidth = false,
}) => {
  // Size styles
  const sizes = {
    xs: "px-4 py-1.5 text-xs",
    sm: "px-6 py-2 text-sm",
    md: "px-9 py-3 text-base",
    lg: "px-12 py-4 text-lg",
  };

  const currentSize = sizes[size];

  const containerClass = `relative overflow-hidden inline-flex rounded-full bg-black cursor-pointer ${fullWidth ? 'w-full sm:w-fit' : 'w-fit'}`;
  const innerClass = `relative overflow-hidden inline-flex p-[2px] rounded-full bg-black cursor-pointer ${fullWidth ? 'w-full sm:w-fit' : 'w-fit'}`;
  const buttonClass = `bg-black text-white rounded-full font-montserrat font-bold relative overflow-hidden hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap border border-white/20 ${currentSize} ${fullWidth ? 'w-full sm:w-fit' : 'w-fit'} ${className || ''}`;

  return (
    <div className={containerClass}>
      <div className={innerClass}>
        <button className={buttonClass}>
          {children}
          <div className="absolute bottom-0 left-4 right-4 h-3 bg-blue-800 blur-sm opacity-80"></div>
        </button>
      </div>
    </div>
  );
};

export default FooterButton;
