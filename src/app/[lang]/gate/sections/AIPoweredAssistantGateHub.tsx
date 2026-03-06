export default function AIPoweredAssistantGateHub({
  locale,
  description,
  imageSrc = "/images/gate/visualization/Video (1).png",
}: {
  locale: any;
  description: string;
  imageSrc?: string;
}) {
  return (
    <section className="boxed-section bg-black pt-40 pb-20">
      <div>
        {/* Bottom Section - What Is Visualization Tech Gate */}
        <div className="flex max-w-[1200px] flex-col items-center gap-16 justify-self-center lg:flex-row">
          {/* Left Side - Text */}
          <div className="flex-1 space-y-6">
            <div className="rounded-xl bg-transparent p-1">
              <div className="space-y-6">
                <h2 className="font-oxanium text-4xl font-semibold tracking-tight text-white">
                  {locale === "en" ? (
                    <>
                      What is{" "}
                      <span className="text-[#1DE483]">
                        AI Powered Assistant
                      </span>{" "}
                      Gate?
                    </>
                  ) : (
                    <>
                      ما هي بوابة{" "}
                      <span className="text-[#1DE483]">
                        المساعد المدعومة بالذكاء الاصطناعي؟
                      </span>
                    </>
                  )}
                </h2>

                <div className="h-px w-full bg-white/20"></div>

                <p className="font-montserrat text-lg leading-relaxed font-medium text-[#fafafabf]">
                  {description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - VR Image */}
          <div className="flex-1">
            <div className="relative">
              <div className="max-w-[540px] overflow-hidden rounded-sm bg-gradient-to-br from-gray-900 to-black">
                <img
                  src={imageSrc}
                  alt="Visualization Tech Gate Demo"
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
    </section>
  );
}
