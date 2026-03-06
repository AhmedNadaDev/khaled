import { ExploreButton } from "@/components/button/explore-button";
import Link from "next/link";

export default function VisualizationTechIntroSection({
  dict,
  locale,
}: {
  dict?: any;
  locale?: string;
}) {
  return (
    <section className="boxed-section bg-[#0D0009] py-20 drop-shadow-[-200px_0px_200px_#FF00C075] drop-shadow-[200px_0px_200px_#FF00C075]">
      <div>
        {/* Top Section - Solutions We Provide */}
        <div className="mb-20 max-w-[1200px] justify-self-center">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="font-oxanium mb-6 text-2xl sm:text-4xl font-semibold text-white">
              <span>
                {locale === "en" ? (
                  "Visualization"
                ) : (
                  <span className="text-[#FF3EE7]">حلول </span>
                )}
              </span>
              <span className="px-2">
                {locale === "en" ? (
                  <>
                    Tech Gate <span className="text-[#FF3EE7]">Solutions</span>{" "}
                    We Provide
                  </>
                ) : (
                  "لبوابة تقنية التصور التي نقدمها"
                )}
              </span>
            </h2>
            <p className="font-montserrat mx-auto max-w-4xl text-sm sm:text-lg font-medium text-white/80">
              {locale === "en"
                ? "A complete set of visualization solutions that bring online products to life."
                : "مجموعة كاملة من حلول التصور التي تجعل المنتجات عبر الإنترنت تنبض بالحياة."}
            </p>
          </div>

          {/* Main Visual Frame */}
          <div>
            <div className="relative rounded-2xl border-[5px] border-[#FF3EE7] bg-[#d330a14c] p-3.5 sm:p-8">
              {/* Full Image */}
              <div className="mb-4 sm:mb-8">
                <img
                  src="/images/gate/visualization/image1.png"
                  alt="Product Visualization Suite"
                  className="h-auto w-full rounded-xl"
                />
              </div>

              {/* Product Visualization Suite */}
              <div className="rounded-xl text-center">
                <div className="mb-2 sm:mb-4 flex items-center justify-center gap-4">
                  <h3 className="font-oxanium text-xl sm:text-3xl font-semibold text-white">
                    {
                      dict.gates.visualization.demo.productVisualizationSuite
                        .title
                    }
                  </h3>
                  <Link
                    href={`/${locale}/gate/visualization-tech/product-visualization-suite`}
                    className="absolute top-5 end-5 sm:top-10 sm:end-10 md:top-auto md:end-auto md:relative"
                  >
                    <ExploreButton />
                  </Link>
                  {/* <button className="rounded-lg bg-[#fb5de9] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#fb5de9]/80">
                    {dict.gates.visualization.learnMore} →
                  </button> */}
                </div>
                <p className="font-montserrat text-sm sm:text-lg font-[400] text-white/90">
                  {dict.gates.visualization.demo.threeDView.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - What Is Visualization Tech Gate */}
        <div className="flex max-w-[1200px] flex-col-reverse gap-10 sm:gap-16 justify-self-center lg:flex-row">
          {/* Left Side - Text */}
          <div className="flex-1 space-y-6">
            <div className="rounded-xl bg-transparent p-4">
              <div className="space-y-6">
                <h2 className="font-oxanium text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                  {locale === "en" ? (
                    <>
                      What is{" "}
                      <span className="text-[#FF3EE7]">Visualization</span> Tech
                      Gate?
                    </>
                  ) : (
                    <>
                      ما هي بوابة تقنية{" "}
                      <span className="text-[#FF3EE7]">التصور</span>
                    </>
                  )}
                </h2>

                <div className="h-px w-full bg-white/20"></div>

                <p className="font-montserrat text-sm sm:text-lg leading-relaxed font-medium text-white">
                  {dict.gates.visualization.demo.whatIsDescription}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - VR Image */}
          <div className="flex-1">
            <div className="relative h-full w-full">
              <div className="h-full w-full overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-black">
                <img
                  src="/images/gate/visualization/Video (1).png"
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
