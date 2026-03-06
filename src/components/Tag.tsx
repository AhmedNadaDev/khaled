import type { FC } from "react";

interface TagProps {
  highlightedText?: string;
  normalText?: string;
  highlightLast?: boolean;
  solidColor?: string;
  dir?: "ltr" | "rtl";
}

const Tag: FC<TagProps> = ({
  highlightedText,
  normalText,
  highlightLast = false,
  solidColor,
  dir = "rtl",
}) => {
  const highlightClassName = solidColor
    ? "font-montserrat text-sm font-medium sm:text-base md:text-lg"
    : "gradient-text font-montserrat text-sm font-medium sm:text-base md:text-lg";

  const HighlightedSpan = (
    <span
      className={highlightClassName}
      style={solidColor ? { color: solidColor } : undefined}
    >
      {highlightedText}
    </span>
  );

 

  return (
    <div
      className="mb-4 inline-flex min-h-[36px] items-center gap-1 rounded-[24px] border border-white/10 bg-white/10 px-3 py-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] backdrop-blur-md sm:mb-6 sm:gap-1.5 sm:px-3"
      dir={dir}
    >
{normalText ? (
  <>
    {(() => {
      const words = normalText.trim().split(/\s+/);  
      const firstWord =words.slice(0, 2).join(" ");
      const restWords = words.slice(2).join(" ");

      return (
        <>
          <span className="font-montserrat text-sm font-medium text-white sm:text-base md:text-lg">
            {firstWord}
          </span>

          {highlightedText && HighlightedSpan}

          {restWords && (
            <span className="font-montserrat text-sm font-medium text-white sm:text-base md:text-lg">
              {" " + restWords}
            </span>
          )}
        </>
      );
    })()}
  </>
) : (
  highlightedText && HighlightedSpan
)}
    </div>
  );
};

export default Tag;
