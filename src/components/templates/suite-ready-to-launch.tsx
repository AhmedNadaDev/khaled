import GradientButton from "../button/gradient-button";

interface SuiteReadyToLaunchProps {
  dict?: any;
  locale?: string;
}

export default function SuiteReadyToLaunch({
  dict,
  locale,
}: SuiteReadyToLaunchProps) {
  const isRTL = locale === "ar";

  // Fallback values when dict is not provided
  const fallbackData = {
    title: "Are You Ready To Launch?",
    subtitle: "Smooth Integrations with Leading Platforms",
    description:
      "Our SDKs and plugins for Websites & Mobile Applications are designed to connect effortlessly with the world's most trusted platforms allowing easy integration into your brand sites. Whether you're running an online store or a mobile app, we've got you covered.",
    webPlatforms: "Web Platforms",
    mobilePlatforms: "Mobile Platforms",
    getWebSDK: "Get Web SDK",
    getMobileSDK: "Get Mobile SDK",
  };
  console.log("dict:", dict?.suiteReadyToLaunch);

  const data = dict?.suiteReadyToLaunch || fallbackData;
  return (
    <div
      className={`relative flex min-h-screen flex-col items-start gap-2.5 p-4 sm:p-8 md:p-20`}
      style={{ backgroundColor: "#040712" }}
    >
      <div
        className="relative flex flex-col items-center justify-center gap-6 self-stretch rounded-[24px] px-4 py-8 sm:gap-8 sm:rounded-[32px] sm:px-6 sm:py-12 md:gap-12 md:px-8 md:py-16 lg:gap-16 lg:py-20"
        style={{
          background:
            "url('https://api.builder.io/api/v1/image/assets/TEMP/2690a8b04f8bcf5a35d2a0e2a4830c938a8816dc?width=2560') lightgray 50% / cover no-repeat",
        }}
      >
        {/* 3D Cube Icon */}
        <div className="relative flex flex-col items-start gap-4 self-stretch px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
          <div className="relative flex flex-col items-center gap-6 self-stretch sm:gap-8 lg:gap-12">
            <div className="relative flex flex-col items-center gap-3 sm:gap-4 lg:gap-5">
              <div className="relative flex flex-col items-center gap-2 sm:gap-3">
                <h1
                  className="font-oxanium text-center text-xl leading-tight font-bold tracking-[-0.72px] sm:text-2xl sm:leading-[44px] md:text-3xl lg:text-[36px]"
                  style={{ color: "var(--Gray-25, #FAFAFA)" }}
                >
                  {data.title}
                </h1>
              </div>
              <p
                className="font-montserrat w-full max-w-[1176px] text-center text-sm leading-5 font-normal sm:text-base sm:leading-6 md:text-lg md:leading-7 lg:text-[20px] lg:leading-[30px]"
                style={{ color: "var(--Gray-200, #ECECED)" }}
              >
                {data.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex w-full max-w-[1190px] flex-col items-start justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-[35px]">
          <div className="relative flex flex-col items-center gap-2.5 self-stretch">
            <p className="font-montserrat self-stretch text-center text-xs leading-4 font-normal text-white sm:text-sm sm:leading-5 md:text-base md:leading-6 lg:text-[18px] lg:leading-[28px]">
              {data.description}
            </p>
          </div>

          <div className="relative flex flex-col items-start justify-center gap-3 self-stretch sm:gap-4 md:flex-row md:gap-6">
            {/* Web Platforms Card */}
            <div className="relative flex w-full flex-col items-center gap-3 overflow-hidden rounded-xl border border-white/20 bg-transparent px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:max-w-[320px]">
              <div className="relative flex flex-col items-center gap-3 sm:gap-4">
                {/* Featured Icon */}
                <div className="relative flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/20 bg-transparent sm:h-12 sm:w-12 sm:rounded-[10px]">
                  {/* Blurred background globe icon */}
                  <svg
                    className="absolute h-6 w-6 blur-[5.85px]"
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_f_globe_blur)">
                      <ellipse
                        cx="22"
                        cy="22"
                        rx="4"
                        ry="9"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M30.5 19H13.5"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect
                        x="13"
                        y="13"
                        width="18"
                        height="18"
                        rx="8"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M30.5 25H13.5"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <defs>
                      <filter
                        id="filter0_f_globe_blur"
                        x="-1.7"
                        y="-1.7"
                        width="47.4"
                        height="47.4"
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
                          stdDeviation="5.85"
                          result="effect1_foregroundBlur_globe_blur"
                        />
                      </filter>
                    </defs>
                  </svg>

                  {/* Sharp globe icon */}
                  <svg
                    className="h-6 w-6"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <ellipse
                      cx="12"
                      cy="12"
                      rx="4"
                      ry="9"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20.5 9H3.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="8"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20.5 15H3.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="relative flex flex-col items-center gap-2">
                  <h3 className="font-montserrat self-stretch text-center text-base leading-5 font-bold text-white sm:text-lg sm:leading-6 md:text-[20px] md:leading-[30px]">
                    {data.webPlatforms}
                  </h3>
                </div>
              </div>

              {/* Platform Icons */}
              <div className="relative flex items-start gap-2 sm:gap-3 lg:gap-4">
                {/* Shopify */}
                <svg
                  width="24"
                  height="24"
                  className="sm:h-8 sm:w-8"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M22.5647 4.66309C23.0891 5.18635 23.6834 5.77901 23.6834 5.77901C23.6834 5.77901 26.1302 5.96099 26.2456 5.97099C26.3621 5.98099 26.5024 6.07 26.5243 6.231C26.5461 6.392 30 29.861 30 29.861L21.5247 31.7033L22.5647 4.66309ZM21.2646 3.77413C21.1997 3.78254 21.1433 3.79536 21.1042 3.80701C21.0833 3.81301 20.733 3.92201 20.1529 4.10201C19.5847 2.46001 18.5827 0.951009 16.8204 0.951009C16.7717 0.951009 16.7209 0.953014 16.6712 0.956014C16.1697 0.290014 15.5487 0 15.0124 0C10.9058 0 8.94353 5.16001 8.32858 7.78101C6.73251 8.27801 5.59914 8.631 5.45485 8.677C4.56328 8.958 4.53542 8.98602 4.419 9.82902C4.33044 10.468 2 28.581 2 28.581L20.1599 32L20.1792 31.9958L21.2646 3.77413ZM16.5368 5.04801C16.5368 5.11101 16.5358 5.16901 16.5358 5.22701C15.5358 5.53801 14.4502 5.87601 13.3616 6.21501C13.9726 3.84501 15.1179 2.69999 16.1199 2.26799C16.3717 2.90399 16.5368 3.81701 16.5368 5.04801ZM14.899 1.10702C15.0771 1.10702 15.2552 1.16801 15.4264 1.28601C14.1099 1.90801 12.6999 3.476 12.1038 6.606C11.2332 6.877 10.3824 7.142 9.5953 7.387C10.2928 4.999 11.9496 1.10702 14.899 1.10702ZM15.6065 15.062C15.6065 15.062 14.5437 14.492 13.2412 14.492C11.3307 14.492 11.2342 15.697 11.2342 16C11.2342 17.657 15.5308 18.292 15.5308 22.172C15.5308 25.224 13.6044 27.19 11.0063 27.19C7.88876 27.19 6.29468 25.24 6.29468 25.24L7.12954 22.469C7.12954 22.469 8.7684 23.883 10.1515 23.883C11.0541 23.883 11.4222 23.168 11.4222 22.646C11.4222 20.485 7.89673 20.388 7.89673 16.837C7.89673 13.849 10.0311 10.957 14.3397 10.957C15.9995 10.957 16.8204 11.435 16.8204 11.435L15.6065 15.062ZM17.6125 4.89201C17.6125 4.78301 17.6135 4.676 17.6135 4.559C17.6135 3.539 17.4722 2.717 17.2463 2.066C18.1548 2.18 18.7598 3.21898 19.1489 4.41398C18.6931 4.55598 18.1747 4.71701 17.6125 4.89201Z"
                    fill="#81BF37"
                  />
                </svg>

                {/* WooCommerce */}
                <svg
                  width="24"
                  height="24"
                  className="sm:h-8 sm:w-8"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M29.0172 6.4375H2.96992C1.32152 6.4375 -0.0128931 7.785 9.39999e-05 9.42031V19.363C9.39999e-05 21.0114 1.33461 22.3458 2.98301 22.3458H15.3198L20.9584 25.4856L19.6763 22.3458H29.0172C30.6656 22.3458 32 21.0114 32 19.363V9.42031C32 7.77191 30.6656 6.4375 29.0172 6.4375ZM2.42051 8.74002C2.0542 8.76619 1.77946 8.89701 1.59631 9.14557C1.41316 9.38106 1.34775 9.68196 1.38699 10.0221C2.15886 14.9281 2.8784 18.2379 3.54561 19.9517C3.80726 20.5797 4.10816 20.8806 4.46139 20.8545C5.01085 20.8152 5.66497 20.0564 6.43684 18.5781C6.8424 17.7408 7.47037 16.4849 8.32073 14.8103C9.02715 17.2829 9.99525 19.1407 11.212 20.3835C11.5521 20.7367 11.9054 20.8937 12.2454 20.8675C12.5464 20.8413 12.7818 20.6843 12.9388 20.3965C13.0697 20.148 13.122 19.8601 13.0958 19.5331C13.0173 18.3426 13.1351 16.6811 13.4622 14.5487C13.8023 12.3508 14.2209 10.7678 14.7312 9.82587C14.8358 9.62963 14.875 9.43339 14.862 9.19791C14.8358 8.897 14.705 8.64844 14.4564 8.45221C14.2079 8.25597 13.9331 8.16439 13.6322 8.19055C13.2528 8.21672 12.965 8.39987 12.7688 8.76619C11.9577 10.2445 11.382 12.6386 11.0419 15.9616C10.5448 14.7057 10.1261 13.2273 9.79904 11.4873C9.65516 10.7155 9.30195 10.3492 8.72627 10.3884C8.33381 10.4146 8.00675 10.6762 7.7451 11.1734L4.88003 16.6288C4.40905 14.7318 3.96425 12.4162 3.55869 9.68196C3.46711 9.00167 3.08772 8.68768 2.42051 8.74002ZM27.6305 9.682C28.5594 9.87824 29.2528 10.3754 29.7237 11.1996C30.1424 11.906 30.3516 12.7564 30.3516 13.7768C30.3516 15.1243 30.0116 16.3541 29.3312 17.4792C28.5463 18.7874 27.5258 19.4415 26.2569 19.4415C26.0345 19.4415 25.799 19.4154 25.5504 19.363C24.6216 19.1668 23.9282 18.6697 23.4572 17.8455C23.0386 17.126 22.8292 16.2625 22.8292 15.2551C22.8292 13.9077 23.1694 12.6779 23.8497 11.5659C24.6477 10.2576 25.6682 9.60351 26.9241 9.60351C27.1465 9.60351 27.382 9.62967 27.6305 9.682ZM27.0811 16.7596C27.5651 16.3279 27.8922 15.6868 28.0754 14.8234C28.1277 14.5225 28.1669 14.1955 28.1669 13.8553C28.1669 13.4759 28.0884 13.0704 27.9314 12.6648C27.7352 12.1546 27.4735 11.8799 27.1595 11.8144C26.6886 11.7229 26.2307 11.9845 25.799 12.6256C25.4458 13.1227 25.2233 13.646 25.1056 14.1824C25.0401 14.4833 25.014 14.8104 25.014 15.1374C25.014 15.5168 25.0925 15.9224 25.2495 16.3279C25.4458 16.8381 25.7074 17.1128 26.0214 17.1783C26.3484 17.2437 26.7016 17.0998 27.0811 16.7596ZM21.521 11.1996C21.05 10.3754 20.3435 9.87824 19.4278 9.682C19.1791 9.62967 18.9437 9.60351 18.7213 9.60351C17.4654 9.60351 16.445 10.2576 15.6469 11.5659C14.9666 12.6779 14.6265 13.9077 14.6265 15.2551C14.6265 16.2625 14.8358 17.126 15.2544 17.8455C15.7254 18.6697 16.4188 19.1668 17.3476 19.363C17.5962 19.4154 17.8317 19.4415 18.0541 19.4415C19.3231 19.4415 20.3435 18.7874 21.1285 17.4792C21.8088 16.3541 22.1489 15.1243 22.1489 13.7768C22.1489 12.7564 21.9396 11.906 21.521 11.1996ZM19.8725 14.8234C19.6894 15.6868 19.3623 16.3279 18.8783 16.7596C18.4989 17.0998 18.1457 17.2437 17.8186 17.1783C17.5046 17.1128 17.2429 16.8381 17.0467 16.3279C16.8897 15.9224 16.8112 15.5168 16.8112 15.1374C16.8112 14.8104 16.8374 14.4833 16.9029 14.1824C17.0206 13.646 17.2429 13.1227 17.5962 12.6256C18.028 11.9845 18.4858 11.7229 18.9568 11.8144C19.2708 11.8799 19.5324 12.1546 19.7286 12.6648C19.8856 13.0704 19.9641 13.4759 19.9641 13.8553C19.9641 14.1955 19.938 14.5225 19.8725 14.8234Z"
                    fill="#7F54B3"
                  />
                </svg>

                {/* OpenCart */}
                <svg
                  width="24"
                  height="24"
                  className="sm:h-8 sm:w-8"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_opencart)">
                    <path
                      d="M21.3915 25.3359C21.3915 26.6062 20.3617 27.636 19.0914 27.636C19.0904 27.636 19.0904 27.636 19.0895 27.636C19.0798 27.636 19.0681 27.636 19.0575 27.636C18.4301 27.636 17.8618 27.3781 17.4545 26.9621C17.0347 26.5596 16.7728 25.9943 16.7728 25.3669C16.7728 25.3553 16.7728 25.3427 16.7728 25.331V25.333C16.7787 24.0559 17.8124 23.0232 19.0885 23.0164H19.0895H19.1234C19.7498 23.0164 20.3161 23.2772 20.7176 23.6971L20.7185 23.6981C21.1336 24.1053 21.3915 24.6726 21.3915 25.299V25.3359ZM10.8781 25.3339V25.3679C10.8781 25.9943 10.6172 26.5606 10.1973 26.9621L10.1964 26.963C9.78909 27.3781 9.22182 27.636 8.59539 27.636C8.58376 27.636 8.57115 27.636 8.55951 27.636H8.56145C8.56145 27.636 8.56048 27.636 8.55951 27.636C7.28921 27.636 6.25939 26.6062 6.25939 25.3359C6.25939 25.3349 6.25939 25.3349 6.25939 25.3339C6.25939 25.3243 6.25939 25.3126 6.25939 25.3019C6.25939 24.6746 6.51733 24.1063 6.93333 23.699C7.33576 23.2792 7.90109 23.0173 8.52848 23.0173H8.56436H8.56242C9.83951 23.0232 10.8722 24.0569 10.879 25.333L10.8781 25.3339ZM0 4.36328C0.485818 4.87916 0.992 5.35819 1.52436 5.80813L1.55152 5.83043C2.04897 6.24352 2.60461 6.62461 3.19418 6.95334L3.25042 6.98243C3.78279 7.28692 4.41115 7.58461 5.06376 7.8348L5.15976 7.8668C5.80267 8.10728 6.58327 8.3274 7.38521 8.48837L7.48703 8.50583C8.39919 8.6933 9.33495 8.8407 10.2943 8.94801C11.2537 9.05532 12.4234 9.14195 13.8036 9.20789C15.1838 9.27383 16.6061 9.31843 18.0703 9.34171C19.5345 9.36498 21.2774 9.37661 23.2989 9.37661C24.5996 9.37661 25.7435 9.39989 26.7307 9.44643C27.6693 9.48522 28.5459 9.56861 29.408 9.69565L29.2713 9.67916C29.9336 9.77225 30.5222 9.90801 31.0895 10.0884L31.0119 10.067C31.3998 10.1766 31.7353 10.3676 32.0107 10.6227L32.0087 10.6217C32.1998 10.8069 32.3248 11.06 32.3452 11.3412V11.3451C32.3423 11.6796 32.2405 11.9909 32.0679 12.2498L32.0718 12.244C31.8264 12.6493 31.5646 13.0004 31.2737 13.3243L31.2795 13.3175C30.9472 13.6963 30.5286 14.1223 30.0238 14.5955C29.5189 15.0687 28.9758 15.5578 28.3947 16.0627C27.8135 16.5676 27.1632 17.1242 26.4436 17.7325C24.7124 19.2019 23.3742 20.3575 22.4291 21.1992C22.7714 20.6183 23.1273 20.117 23.521 19.6496L23.5074 19.667C23.9515 19.1247 24.3911 18.6311 24.8262 18.1863C25.2613 17.7415 25.7034 17.2806 26.1527 16.8035C26.602 16.3264 26.9899 15.8982 27.3164 15.5187C27.6073 15.1909 27.8604 14.8195 28.0611 14.4181L28.0747 14.389C28.1988 14.1679 28.2715 13.9041 28.2715 13.6229C28.2715 13.5463 28.2657 13.4716 28.256 13.3979L28.257 13.4067C28.1542 13.0673 27.9253 12.7938 27.6257 12.6338L27.6189 12.6309C27.1476 12.3575 26.5968 12.1558 26.0121 12.0588L25.984 12.0549C25.1598 11.8969 24.1755 11.7786 23.1738 11.7272L23.1205 11.7252C21.931 11.6502 20.5088 11.627 18.8538 11.6554C17.2816 11.6741 15.8122 11.646 14.4456 11.571C13.0789 11.496 11.8811 11.3884 10.8519 11.2481C9.74448 11.0998 8.77285 10.899 7.82642 10.6353L7.98158 10.6721C7.06036 10.4249 6.31467 10.1766 5.58739 9.89249L5.74255 9.94583C5.08121 9.68498 4.51588 9.39019 3.98448 9.04498L4.0223 9.06825C3.53551 8.7628 3.11661 8.45637 2.72 8.1228L2.73745 8.13734C2.39224 7.82995 2.08 7.50122 1.79782 7.14825L1.78521 7.13274C1.54376 6.84474 1.31006 6.52668 1.0977 6.1931L1.07636 6.15625C0.921212 5.89767 0.734061 5.5796 0.514909 5.20207C0.295758 4.82453 0.124444 4.54591 0.000969697 4.36619L0 4.36328Z"
                      fill="url(#paint0_linear_opencart)"
                    />
                  </g>
                  <defs>
                    <linearGradient
                      id="paint0_linear_opencart"
                      x1="1617.26"
                      y1="1845.34"
                      x2="1617.26"
                      y2="4.36328"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#04B6F0" />
                      <stop offset="1" stopColor="#3ECAF0" />
                    </linearGradient>
                    <clipPath id="clip0_opencart">
                      <rect width="32" height="32" fill="white" />
                    </clipPath>
                  </defs>
                </svg>

                {/* Magento */}
                <svg
                  width="24"
                  height="24"
                  className="sm:h-8 sm:w-8"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M15.9915 0L2.66663 8.20446V23.7945L6.1272 25.8663V10.2745L15.9943 4.17759L25.8703 10.2657L25.911 10.2896L25.9065 25.8431L29.3333 23.7945V8.20446L15.9915 0ZM17.7552 27.8262L15.9915 28.9218L14.2264 27.8203V9.6123L9.65574 12.4721V28.0604L15.9915 32L22.3807 28.0324V12.4623L17.7552 9.59827V27.8262Z"
                    fill="#F45C1F"
                  />
                </svg>
              </div>

              {/* Button with Gradient Effect */}
              <div className="relative flex items-center justify-center">
                <GradientButton size="sm">{data.getWebSDK}</GradientButton>
              </div>
              <div
                className="absolute right-0 bottom-0 left-0 h-4 opacity-40 blur-xl"
                style={{ backgroundColor: "cyan" }}
              ></div>
            </div>

            {/* Mobile Platforms Card */}
            <div className="relative flex w-full flex-col items-center gap-3 overflow-hidden rounded-xl border border-white/20 bg-transparent px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:max-w-[320px]">
              <div className="relative flex flex-col items-center gap-3 sm:gap-4">
                {/* Featured Icon */}
                <div className="relative flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/20 bg-transparent sm:h-12 sm:w-12 sm:rounded-[10px]">
                  {/* Blurred background mobile icon */}
                  <svg
                    className="absolute h-6 w-6 blur-[5.85px]"
                    width="38"
                    height="44"
                    viewBox="0 0 38 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_f_mobile_blur)">
                      <path
                        d="M16.499 12.9963V14.7971C16.474 15.1001 16.6966 15.3672 16.9992 15.3973H21.0009C21.3034 15.3672 21.526 15.1001 21.5011 14.7971V12.9963"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16.9991 28.0026H21.0008"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.0016 31.0038H14.9983C13.8932 31.0038 12.9974 30.108 12.9974 29.003V14.9972C12.9974 13.8921 13.8932 12.9963 14.9983 12.9963H23.0016C24.1066 12.9963 25.0024 13.8921 25.0024 14.9972V29.003C25.0024 30.108 24.1066 31.0038 23.0016 31.0038Z"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <defs>
                      <filter
                        id="filter0_f_mobile_blur"
                        x="-4.7"
                        y="-1.7"
                        width="47.4"
                        height="47.4"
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
                          stdDeviation="5.85"
                          result="effect1_foregroundBlur_mobile_blur"
                        />
                      </filter>
                    </defs>
                  </svg>

                  {/* Sharp mobile icon */}
                  <svg
                    className="h-6 w-6"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.49898 2.99634V4.79709C9.47401 5.10014 9.69661 5.36725 9.99919 5.39734H14.0009C14.3034 5.36725 14.526 5.10014 14.5011 4.79709V2.99634"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.99915 18.0026H14.0008"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16.0016 21.0038H7.99827C6.89324 21.0038 5.99744 20.108 5.99744 19.003V4.99717C5.99744 3.89214 6.89324 2.99634 7.99827 2.99634H16.0016C17.1066 2.99634 18.0024 3.89214 18.0024 4.99717V19.003C18.0024 20.108 17.1066 21.0038 16.0016 21.0038Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="relative flex flex-col items-center gap-2 self-stretch">
                  <h3 className="font-montserrat text-center text-base leading-5 font-bold text-white sm:text-lg sm:leading-6 md:text-[20px] md:leading-[30px]">
                    {data.mobilePlatforms}
                  </h3>
                </div>

                {/* Platform Icons */}
                <div className="relative flex items-start gap-2 sm:gap-3 lg:gap-4">
                  {/* Android */}
                  <svg
                    width="24"
                    height="24"
                    className="sm:h-8 sm:w-8"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_android)">
                      <path
                        d="M4.39968 10.6714C3.29537 10.6714 2.40015 11.5666 2.40015 12.6709V22.002C2.40015 23.1063 3.29537 24.0016 4.39968 24.0016C5.50398 24.0016 6.39921 23.1063 6.39921 22.002V12.6709C6.39921 11.5666 5.50398 10.6714 4.39968 10.6714Z"
                        fill="#4CAF50"
                      />
                      <path
                        d="M27.0611 10.6714C25.9568 10.6714 25.0615 11.5666 25.0615 12.6709V22.002C25.0615 23.1063 25.9568 24.0016 27.0611 24.0016C28.1654 24.0016 29.0606 23.1063 29.0606 22.002V12.6709C29.0606 11.5666 28.1654 10.6714 27.0611 10.6714Z"
                        fill="#4CAF50"
                      />
                      <path
                        d="M23.0619 10.6714H8.39871C8.03061 10.6714 7.73218 10.9698 7.73218 11.3379V22.002C7.73187 23.5859 8.84635 24.9512 10.3982 25.268V30.0002C10.3982 31.1045 11.2935 31.9997 12.3978 31.9997C13.5021 31.9997 14.3973 31.1045 14.3973 30.0002V25.3346H17.0634V30.0002C17.0634 31.1045 17.9586 31.9997 19.0629 31.9997C20.1672 31.9997 21.0624 31.1045 21.0624 30.0002V25.268C22.6143 24.9512 23.7288 23.5859 23.7285 22.002V11.3379C23.7284 10.9698 23.43 10.6714 23.0619 10.6714Z"
                        fill="#4CAF50"
                      />
                      <path
                        d="M20.5759 2.76929L22.2009 1.14567C22.4656 0.889922 22.4729 0.468021 22.2173 0.203208C21.9615 -0.0615428 21.5396 -0.0688536 21.2748 0.186836C21.2692 0.19221 21.2638 0.197646 21.2584 0.203208L19.3655 2.09614C17.0472 1.08906 14.4149 1.08906 12.0966 2.09614L10.2037 0.201895C9.93894 -0.0538571 9.51698 -0.0464838 9.26123 0.218267C9.01179 0.476581 9.01179 0.886048 9.26123 1.1443L10.8848 2.76923C8.9055 4.07892 7.72002 6.29847 7.73227 8.67185C7.73227 9.03995 8.0307 9.33838 8.3988 9.33838H23.0621C23.4302 9.33838 23.7286 9.03995 23.7286 8.67185C23.7408 6.29853 22.5553 4.07899 20.5759 2.76929Z"
                        fill="#4CAF50"
                      />
                      <path
                        d="M12.6676 6.63409C13.0357 6.63409 13.3342 6.33567 13.3342 5.96756C13.3342 5.59944 13.0357 5.30103 12.6676 5.30103C12.2995 5.30103 12.0011 5.59944 12.0011 5.96756C12.0011 6.33567 12.2995 6.63409 12.6676 6.63409Z"
                        fill="#FAFAFA"
                      />
                      <path
                        d="M19.3327 6.63409C19.7008 6.63409 19.9992 6.33567 19.9992 5.96756C19.9992 5.59944 19.7008 5.30103 19.3327 5.30103C18.9646 5.30103 18.6661 5.59944 18.6661 5.96756C18.6661 6.33567 18.9646 6.63409 19.3327 6.63409Z"
                        fill="#FAFAFA"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_android">
                        <rect width="32" height="32" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>

                  {/* Apple */}
                  <svg
                    width="24"
                    height="24"
                    className="sm:h-8 sm:w-8"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M28.0102 10.9076C27.0144 11.548 26.1895 12.4433 25.6128 13.5098C25.0361 14.5762 24.7264 15.7789 24.7127 17.0053C24.7167 18.3855 25.106 19.7343 25.8325 20.8844C26.559 22.0346 27.5908 22.9357 28.8 23.476C28.3232 25.0917 27.6177 26.6228 26.707 28.0179C25.4039 29.9883 24.0413 31.9584 21.9681 31.9584C19.895 31.9584 19.3618 30.6933 16.9726 30.6933C14.6427 30.6933 13.8133 32 11.9178 32C10.0222 32 8.69942 30.1748 7.17896 27.935C5.17054 24.7972 4.06674 21.1174 4 17.337C4 11.1151 7.85039 7.81756 11.6413 7.81756C13.6554 7.81756 15.3338 9.20697 16.5975 9.20697C17.8019 9.20697 19.6778 7.73443 21.9681 7.73443C23.1458 7.70252 24.3128 7.97524 25.3664 8.5286C26.42 9.08195 27.328 9.89895 28.0102 10.9076ZM20.8822 5.10059C21.8919 3.85308 22.4634 2.27946 22.5014 0.642594C22.5031 0.426807 22.4832 0.211429 22.4421 0C20.7078 0.177946 19.1041 1.04617 17.9598 2.4266C16.9405 3.6244 16.3474 5.156 16.2815 6.7611C16.2822 6.9563 16.3021 7.1509 16.3407 7.34184C16.4775 7.36899 16.6163 7.3829 16.7554 7.38341C17.5547 7.31661 18.3327 7.07979 19.0421 6.68736C19.7516 6.29492 20.3776 5.75506 20.8822 5.10059Z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>

              {/* Button with Gradient Effect */}
              <div className="relative flex items-center justify-center">
                <GradientButton size="sm">{data.getMobileSDK}</GradientButton>
              </div>
              <div
                className="absolute right-0 bottom-0 left-0 h-4 opacity-40 blur-xl"
                style={{ backgroundColor: "cyan" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
