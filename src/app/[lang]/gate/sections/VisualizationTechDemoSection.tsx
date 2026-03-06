interface VisualizationTechDemoSectionProps {
  dict?: {
    visualizationTech?: {
      demo?: {
        whatIsTitle?: string;
        whatIsDescription?: string;
        solutionsTitle?: string;
        productVisualizationSuite?: {
          title?: string;
          description?: string;
        };
        threeDView?: {
          title?: string;
          description?: string;
        };
        spinView?: {
          title?: string;
          description?: string;
        };
      };
    };
    [key: string]: unknown;
  };
}

export default function VisualizationTechDemoSection({ dict }: VisualizationTechDemoSectionProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 bg-gradient-to-b from-transparent to-[#FD18EA]/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-6 text-center lg:text-start">
            <h2 className="font-oxanium font-bold text-3xl sm:text-4xl text-white tracking-tight">
              {dict?.visualizationTech?.demo?.whatIsTitle ?? "What is Visualization Tech Gate?"}
            </h2>

            <div className="w-full h-px bg-[#FD18EA] mx-auto lg:mx-0" style={{maxWidth: '200px'}}></div>

            <p className="font-montserrat text-lg sm:text-xl text-white/90 leading-relaxed">
              {dict?.visualizationTech?.demo?.whatIsDescription ?? "Visualization Tech Gate is a comprehensive suite of visualization tools that lets customers explore products as if they were physically in front of them. Using AR, 3D rendering, and interactive features, it enhances engagement, shortens decision-making time, and increases conversions."}
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-4 sm:space-y-6 text-center lg:text-start">
            <h2 className="font-oxanium font-bold text-3xl sm:text-4xl text-white tracking-tight">
              {dict?.visualizationTech?.demo?.solutionsTitle ?? "Visualization Tech Gate Solutions We Provide"}
            </h2>

            <div className="w-full h-px bg-[#FD18EA] mx-auto lg:mx-0" style={{maxWidth: '200px'}}></div>

            <div className="space-y-6 sm:space-y-8">
              {/* Product Visualization Suite */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="font-oxanium font-bold text-xl sm:text-2xl text-white">
                  {dict?.visualizationTech?.demo?.productVisualizationSuite?.title ?? "Product Visualization Suite"}
                </h3>
                <p className="font-montserrat text-base sm:text-lg text-white/90 leading-relaxed">
                  {dict?.visualizationTech?.demo?.productVisualizationSuite?.description ?? "A complete set of visualization solutions that brings products to life for online shoppers."}
                </p>
              </div>

              {/* 3D View */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="font-oxanium font-bold text-xl sm:text-2xl text-white">
                  {dict?.visualizationTech?.demo?.threeDView?.title ?? "3D View"}
                </h3>
                <p className="font-montserrat text-base sm:text-lg text-white/90 leading-relaxed">
                  {dict?.visualizationTech?.demo?.threeDView?.description ?? "Rotate, zoom, and inspect product details with realistic 3D modeling"}
                </p>
              </div>

              {/* 180°-360° View */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="font-oxanium font-bold text-xl sm:text-2xl text-white">
                  {dict?.visualizationTech?.demo?.spinView?.title ?? "180°-360° View"}
                </h3>
                <p className="font-montserrat text-base sm:text-lg text-white/90 leading-relaxed">
                  {dict?.visualizationTech?.demo?.spinView?.description ?? "Spin products to see front, back, and sides from any perspective"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
