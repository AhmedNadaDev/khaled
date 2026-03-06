"use client";

interface ImageSlot {
  src: string;
  width?: string;
  height?: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  transform?: string;
  className?: string;
}

interface MakeupKeyFeaturesProps {
  backgroundBulbColor?: string;
  dict?: {
    makeupHub?: {
      makeupKeyFeatures?: {
        badge: string;
        title: string;
        features: Array<{
          title: string;
          description: string;
        }>;
      };
    };
  };
  locale?: string;
  mainImages?: {
    center: string | ImageSlot;
    right: string | ImageSlot;
    left: string | ImageSlot;
  };
  title?: string;
  badge?: string;
  items?: Array<{
    title: string;
    description: string;
  }>;
  bgColor?: string;
}

const normalizeImage = (
  imgProp: string | ImageSlot | undefined,
  defaults: Partial<ImageSlot> & { src: string },
): ImageSlot => {
  if (!imgProp) {
    return { ...defaults };
  }
  if (typeof imgProp === "string") {
    return { ...defaults, src: imgProp };
  }
  return {
    src: imgProp.src,
    width: imgProp.width ?? defaults.width,
    height: imgProp.height ?? defaults.height,
    top: imgProp.top ?? defaults.top,
    bottom: imgProp.bottom ?? defaults.bottom,
    left: imgProp.left ?? defaults.left,
    right: imgProp.right ?? defaults.right,
    transform: imgProp.transform ?? defaults.transform,
    className: imgProp.className ?? defaults.className ?? "",
  };
};

export default function MakeupKeyFeatures({
  backgroundBulbColor = "#4AA0F7",
  dict,
  locale,
  mainImages,
  title,
  badge,
  items,
  bgColor,
}: MakeupKeyFeaturesProps) {
  const isRTL = locale === "ar";

  const centerImg = normalizeImage(mainImages?.center, {
    src: "/images/hub/Image.png",
    width: "467px",
    height: "306px",
    top: "0",
    left: "50%",
    transform: "translateX(-50%)",
  });

  const rightImg = normalizeImage(mainImages?.left, {
    src: "/images/hub/Image-2.png",
    width: "367px",
    height: "236px",
    bottom: "19%",
    left: "-13%",
  });

  const leftImg = normalizeImage(mainImages?.right, {
    src: "/images/hub/Image-1.png",
    width: "367px",
    height: "287px",
    bottom: "21%",
    right: "-14%",
  });

  const fallbackData = {
    badge: "Makeup",
    title: "Why Make Up Hub Works For Your Brand?",
    features: [
      {
        title: "Experiment Without Limits",
        description:
          "Enables users to test multiple shades, styles, and finishes virtually, without needing physical samples.",
        icon: "/images/hub/10.png",
      },
      {
        title: "Flawless Shade Precision",
        description:
          "Helps customers find their perfect shade and product match before purchase, reducing returns and dissatisfaction.",
        icon: "/images/hub/11.png",
      },
      {
        title: "Real-Time Analytics",
        description:
          "Track your Customers' usage, preferences, and performance instantly and get full insights.",
        icon: "/images/hub/12.png",
      },
      {
        title: "All-in-One Experience",
        description:
          "Seamless VTO experience that brings lips, eyes, and face together in one powerful tool.",
        icon: "/images/hub/13.png",
      },
    ],
  };

  const dictData = dict?.makeupHub?.makeupKeyFeatures || fallbackData;

  const content = {
    badge: badge || dictData.badge,
    title: title || dictData.title,
    features: items || dictData.features,
  };

  return (
    <>
      <style jsx>{`
        @keyframes light-cycle {
          0%,
          100% {
            opacity: 0.8;
            filter: grayscale(100%) brightness(0.5);
            transform: scale(0.95);
          }
          50% {
            opacity: 1;
            filter: grayscale(0%) brightness(1.2);
            transform: scale(1.05);
          }
        }
        .animate-on-off {
          animation: light-cycle 3s ease-in-out infinite;
        }
      `}</style>

      <section
        className={`relative ${bgColor ? `bg-${bgColor}` : `bg-[#0C111D]`} px-4 pt-5 pb-30 lg:px-20`}
      >
        <div
          style={{
            background: backgroundBulbColor,
          }}
          className="pointer-events-none absolute top-0 left-0 z-10 h-[400px] w-full max-w-[800px] rounded-full opacity-10 blur-[120px]"
        ></div>

        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col-reverse items-center gap-5 sm:gap-16 lg:flex-row">
            <div className="flex-1 space-y-8 text-center lg:text-start">
              <h2 className="font-oxanium hidden text-4xl leading-tight font-semibold tracking-tight text-white sm:block">
                {content.title}
              </h2>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {content.features.map((feature, index) => {
                  const isThirdAndLast =
                    content.features.length === 3 && index === 2;

                  return (
                    <div
                      key={index}
                      className={`flex flex-col items-center space-y-4 text-center md:items-start md:text-start ${
                        isThirdAndLast ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="animate-on-off relative">
                        <img
                          src={
                            fallbackData.features[
                              index % fallbackData.features.length
                            ]?.icon || "/images/hub/10.png"
                          }
                          alt={feature.title}
                          className="h-16 w-16 object-contain brightness-110 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] filter"
                        />
                        <div className="absolute inset-0 h-20 w-20 rounded-full bg-white/10 blur-xl"></div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-oxanium text-[18px] font-semibold text-white sm:text-xl">
                          {feature.title}
                        </h3>
                        <p className="font-montserrat tex-[#E6E6E6B2] text-xs leading-relaxed sm:text-base sm:text-white/80">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex w-full flex-1 items-center justify-center">
              <div className="relative z-[2] aspect-[334/245] w-full max-w-[700px] min-w-[334px]">
                <img
                  src={centerImg.src}
                  alt="Center Feature"
                  className="absolute top-0 left-[6%] h-[61.6%] w-[65.6%] rounded-[8px] border border-black object-cover"
                />

                <img
                  src={leftImg.src}
                  alt="Left Feature"
                  className="absolute top-[29.4%] left-[42.5%] h-[49%] w-[57.5%] rounded-[8px] border border-black object-cover"
                />

                <img
                  src={rightImg.src}
                  alt="Right Feature"
                  className="absolute top-[56.3%] left-0 h-[43.7%] w-[53.6%] rounded-[8px] border border-black object-cover"
                />
              </div>
            </div>
            {/* <div className="flex w-full flex-1 items-center justify-center">
              <div className="relative aspect-[3/4] w-full max-w-[360px]">
                <div
                  className="absolute z-0"
                  style={{
                    width: centerImg.width,
                    height: centerImg.height,
                    top: centerImg.top,
                    bottom: centerImg.bottom,
                    left: centerImg.left,
                    right: centerImg.right,
                    transform: centerImg.transform,
                  }}
                >
                  <img
                    src={centerImg.src}
                    alt="Center Feature"
                    className={`h-full w-full object-cover shadow-2xl brightness-90 ${centerImg.className}`}
                  />
                </div>
  
                <div
                  className="absolute z-20"
                  style={{
                    width: leftImg.width,
                    height: leftImg.height,
                    top: leftImg.top,
                    bottom: leftImg.bottom,
                    left: leftImg.left,
                    right: leftImg.right,
                    transform: leftImg.transform,
                  }}
                >
                  <img
                    src={leftImg.src}
                    alt="Left Feature"
                    className={`h-full w-full object-cover shadow-[0_8px_30px_rgb(0,0,0,0.3)] ${leftImg.className}`}
                  />
                </div>
  
                <div
                  className="absolute z-10"
                  style={{
                    width: rightImg.width,
                    height: rightImg.height,
                    top: rightImg.top,
                    bottom: rightImg.bottom,
                    left: rightImg.left,
                    right: rightImg.right,
                    transform: rightImg.transform,
                  }}
                >
                  <img
                    src={rightImg.src}
                    alt="Right Feature"
                    className={`h-full w-full object-cover shadow-[0_8px_30px_rgb(0,0,0,0.3)] ${rightImg.className}`}
                  />
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
}
