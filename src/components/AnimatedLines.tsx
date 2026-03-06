import React, { type FC } from "react";

interface AnimatedLinesProps {
  primaryColor?: string;
  secondaryColor?: string;
}

const AnimatedLines: FC<AnimatedLinesProps> = ({
  primaryColor = "#51E0FF",
  secondaryColor = "#0E1221",
}) => {
  return (
    <div className="relative mx-auto my-16 w-full max-w-4xl overflow-hidden">
      <style>{`
        /* 1. We keep ONLY the shine animation */
        @keyframes flow-shine {
          0% { transform: translateX(-200px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(1000px); opacity: 0; }
        }
        
        /* 2. Apply it to the white rectangles inside the mask */
        .shine-rect-1 {
          animation: flow-shine 4s ease-in-out infinite;
        }
        
        .shine-rect-2 {
          animation: flow-shine 5s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        /* 3. The blue lines are now static and solid - no shrinking! */
        .main-line {
          /* No dash array, no animation here */
        }
      `}</style>

      <svg
        width="100%"
        height="100%"
        viewBox="0 0 913 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        {/* --- LINE 1 (Solid Blue Base) --- */}
        <path
          className="main-line"
          d="M4.53396 12.8891C13.6659 12.8692 21.8736 14.7252 31.3262 13.2773C51.3805 10.2053 72.1146 9.68211 92.3108 7.11623C124.329 3.04843 158.226 4.32112 191.049 6.56624C212.747 8.05041 234.793 11.0423 256.598 15.3541C275.62 19.1156 294.036 17.5839 312.947 19.8083C353.396 24.5662 392.576 14.9979 433.003 18.0956C463.748 20.4514 494.198 19.86 524.754 19.7934C534.578 19.772 544.302 23.9164 554.324 24.6409C563.525 25.306 572.69 23.7078 581.859 23.6878C597.722 23.6533 613.983 17.2554 629.943 20.0108C642.564 22.1898 655.334 19.509 668.013 19.4814C689.972 19.4335 711.7 17.3768 733.701 17.3289C749.199 17.2951 764.235 16.3811 779.515 15.3313C785.916 14.8915 791.859 13.1834 798.316 13.1693C799.675 13.1663 812.48 12.3085 808.631 15.1562"
          stroke="url(#paint0_linear_8112_9793)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* --- SHINE EFFECT LAYER 1 --- */}
        <mask
          id="mask0_8112_9793"
          style={{ maskType: "alpha" }}
          maskUnits="userSpaceOnUse"
          x="1"
          y="0"
          width="914"
          height="29"
        >
          {/* This path defines WHERE the shine appears (matches line 1) */}
          <path
            d="M4.5673 12.8902C14.8477 12.8686 24.0672 14.7232 34.7241 13.2734C57.3334 10.1977 80.6802 9.6706 103.444 7.10091C139.532 3.02708 177.677 4.29351 214.603 6.53258C239.013 8.01276 263.798 11.0006 288.298 15.3085C309.671 19.0665 330.419 17.5314 351.684 19.7523C397.167 24.5028 441.378 14.927 486.854 18.0173C521.44 20.3674 555.724 19.7704 590.123 19.6982C601.182 19.6749 612.084 23.8176 623.358 24.5402C633.709 25.2036 644.044 23.6037 654.366 23.582C672.224 23.5445 690.598 17.1435 708.535 19.896C722.719 22.0727 737.125 19.3895 751.398 19.3595C776.119 19.3076 800.601 17.2468 825.369 17.1947C842.816 17.1581 859.753 16.2413 876.965 15.1886C884.176 14.7476 890.885 13.0384 898.154 13.0231C899.684 13.0199 914.108 12.1597 909.745 15.0081"
            stroke="url(#paint1_linear_8112_9793)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </mask>
        <g mask="url(#mask0_8112_9793)">
          <g filter="url(#filter0_f_8112_9793)">
            {/* The Moving White Box */}
            <rect
              className="shine-rect-1"
              x="0"
              y="-16.0467"
              width="150"
              height="57.1046"
              fill="white"
            />
          </g>
        </g>

        {/* --- LINE 2 (Solid Blue Base) --- */}
        <path
          className="main-line"
          d="M66.6676 8.7413C76.2202 9.02958 84.7144 6.55537 94.672 8.93576C115.798 13.9859 137.511 15.3378 158.76 19.6538C192.448 26.4962 227.841 25.6022 262.063 23.2593C284.685 21.7104 307.598 17.9723 330.195 12.3021C349.907 7.35558 369.244 10.1125 388.915 7.40486C430.991 1.6133 472.439 16.6822 514.572 13.3116C546.615 10.7483 578.493 12.4753 610.456 13.4399C620.733 13.75 630.701 7.98103 641.148 7.20885C650.739 6.49996 660.404 9.09128 669.995 9.38073C686.589 9.88149 703.909 19.6752 720.468 16.1092C733.563 13.2893 747.051 17.5621 760.314 17.9624C783.285 18.6556 806.112 22.2724 829.126 22.967C845.337 23.4562 861.11 25.2163 877.142 27.1813C883.859 28.0046 890.159 30.6648 896.914 30.8687C898.335 30.9116 911.77 32.5263 907.606 28.2633"
          stroke="url(#paint2_linear_8112_9793)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* --- SHINE EFFECT LAYER 2 --- */}
        <mask
          id="mask1_8112_9793"
          style={{ maskType: "alpha" }}
          maskUnits="userSpaceOnUse"
          x="434"
          y="2"
          width="443"
          height="32"
        >
          <path
            d="M438.078 8.7413C443.009 9.01662 447.398 6.5311 452.535 8.89783C463.435 13.919 474.643 15.2414 485.608 19.5283C502.991 26.3245 521.264 25.3827 538.935 22.9936C550.617 21.4143 562.451 17.6454 574.124 11.945C584.308 6.97216 594.287 9.7027 604.446 6.96862C626.177 1.12051 647.555 16.1322 669.312 12.7048C685.858 10.0982 702.313 11.782 718.814 12.7033C724.119 12.9994 729.273 7.21735 734.667 6.43108C739.62 5.70926 744.606 8.28729 749.557 8.56374C758.123 9.04199 767.052 18.8115 775.606 15.2234C782.37 12.3859 789.328 16.6402 796.175 17.0224C808.033 17.6845 819.813 21.2702 831.693 21.9335C840.062 22.4007 848.203 24.1393 856.477 26.0825C859.944 26.8966 863.193 29.5481 866.68 29.7428C867.414 29.7838 874.347 31.3802 872.203 27.1232"
            stroke="url(#paint3_linear_8112_9793)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </mask>
        <g mask="url(#mask1_8112_9793)">
          <g filter="url(#filter1_f_8112_9793)">
            {/* The Moving White Box */}
            <rect
              className="shine-rect-2"
              x="0"
              y="-16.0462"
              width="100"
              height="57.1046"
              fill="white"
            />
          </g>
        </g>

        {/* --- DEFS --- */}
        <defs>
          <filter
            id="filter0_f_8112_9793"
            x="0"
            y="-26.0467"
            width="1200"
            height="77.1046"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="5"
              result="effect1_foregroundBlur_8112_9793"
            />
          </filter>
          <filter
            id="filter1_f_8112_9793"
            x="0"
            y="-26.0462"
            width="1200"
            height="77.1046"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="5"
              result="effect1_foregroundBlur_8112_9793"
            />
          </filter>
          <linearGradient
            id="paint0_linear_8112_9793"
            x1="-35.9342"
            y1="8.99561"
            x2="752.45"
            y2="56.9773"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={primaryColor} />
            <stop offset="0.5" stopColor={secondaryColor} />
            <stop offset="1" stopColor={primaryColor} />
          </linearGradient>
          <linearGradient
            id="paint1_linear_8112_9793"
            x1="-40.9468"
            y1="9.00414"
            x2="844.262"
            y2="79.2832"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" />
            <stop offset="0.5" stopColor="white" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_8112_9793"
            x1="24.53"
            y1="13.2715"
            x2="845.592"
            y2="-49.9902"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={primaryColor} />
            <stop offset="0.5" stopColor={secondaryColor} />
            <stop offset="1" stopColor={primaryColor} />
          </linearGradient>
          <linearGradient
            id="paint3_linear_8112_9793"
            x1="416.317"
            y1="13.3282"
            x2="842.137"
            y2="-3.04565"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0" />
            <stop offset="0.5" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default AnimatedLines;
