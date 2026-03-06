export const ExploreButton = (locale: any) => {
  // console.log(locale, "TEST");

  return (
    <div
      className="relative flex shrink-0 cursor-pointer items-center justify-center gap-[2px] overflow-hidden rounded-[25px] border border-white/10 bg-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-colors group-hover:bg-white/30"
      style={{ width: "88px", height: "24px" }}
    >
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s linear infinite alternate;
        }
      `}</style>
      <div className="animate-shimmer absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>

      <svg
        className="relative z-10 mb-1"
        width="16"
        height="20"
        viewBox="0 0 16 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.66666 15.3333L11.3333 8.66663M11.3333 8.66663H4.66666M11.3333 8.66663V15.3333"
          stroke="url(#paint0_linear_13517_10075)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_13517_10075"
            x1="4.66666"
            y1="12"
            x2="11.3364"
            y2="12"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4AFF35" />
            <stop offset="0.23" stopColor="#32FE6F" />
            <stop offset="0.5" stopColor="#18FEAD" />
            <stop offset="0.7" stopColor="#08FED5" />
            <stop offset="0.8" stopColor="#02FEE4" />
          </linearGradient>
        </defs>
      </svg>

      <span
        className="font-montserrat relative z-10 text-sm font-medium"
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
        {locale?.locale === "ar" ? "اكتشف" : "Explore"}
      </span>
    </div>
  );
};
