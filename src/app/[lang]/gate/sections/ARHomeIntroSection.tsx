export default function ARHomeIntroSection({
  dict,
  locale,
}: {
  dict?: any;
  locale?: string;
}) {
  const isRTL = locale === "ar";

  return (
    <section className="boxed-section bg-[#0d0306] py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col-reverse items-center gap-8 lg:gap-16 lg:flex-row">
          {/* Left Side - Text Description */}
          <div className="flex-1 space-y-6">
            <div className="rounded-xl bg-transparent p-4">
              <div className="space-y-6">
                <h2
                  className={`font-oxanium text-start text-2xl sm:text-4xl font-semibold tracking-tight`}
                >
                  {isRTL ? (
                    <>
                      <span className="text-[#FAFAFA]">ما هي </span>
                      <span className="text-[#9E2D4F]">
                        بوابة الفضاء AR<span className="text-white">؟</span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-[#FAFAFA]">What Is </span>
                      <span className="text-[#9E2D4F]">
                        AR Space Gate<span className="text-white">?</span>
                      </span>
                    </>
                  )}
                </h2>

                <div className="h-px w-full bg-white/20"></div>

                <p
                  className={`font-montserrat max-w-[498px] text-start text-sm sm:text-xl leading-relaxed text-[#FAFAFA]`}
                >
                  {isRTL
                    ? "بوابة الفضاء AR هي حل متطور للواقع المعزز يُمكن العملاء من تصور الأثاث، وديكورات الجدران، وقطع الديكور في مساحاتهم الحقيقية، مما يساعدهم على اتخاذ قرارات شراء أكثر ذكاءً وثقة."
                    : "AR Space Gate is a cutting-edge augmented reality solution that enables customers to visualize furniture, wall accents and decor items in their real spaces, making smarter purchase decisions with confidence."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Example */}
          <div className="flex-1">
            <div className="relative">
              {/* Main Image */}
              <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-black">
                <img
                  src="/images/gate/ai-tech/Video.png"
                  alt="AR Space Gate Demo"
                  className="h-full w-full object-cover"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                    WebkitMaskComposite: "intersect",
                    maskImage:
                      "linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                    maskComposite: "intersect",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="absolute right-0 bottom-0 left-0 z-0 h-40 bg-gradient-to-t to-transparent"
        style={{
          background: "linear-gradient(to top, #0d0306 0%, transparent 100%)",
        }}
      ></div>
    </section>
  );
}
