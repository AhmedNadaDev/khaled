interface AITechDemoSectionProps {
  dict?: {
    aiTech?: {
      demo?: {
        badge?: string;
        title?: string;
        description?: string;
        features?: string[];
      };
    };
  };
  locale?: string;
}

export default function AITechDemoSection({
  dict,
  locale,
}: AITechDemoSectionProps) {
  const isRTL = locale === "ar";
  return (
    <section className="boxed-section bg-[#000d0d] py-12 lg:col-start-1">
      <div className="container mx-auto max-w-7xl">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className={`space-y-6 sm:space-y-8`}>
            <div className="space-y-3 text-center sm:space-y-4 lg:text-start">
              <h2
                className={`font-oxanium text-2xl font-semibold text-[#FAFAFA] md:text-4xl`}
              >
                What is <span className="text-[#1DE4D0]">AI Tech </span>
                Gate?
              </h2>
              <div
                className="mx-auto h-px w-full rounded-full lg:mx-0"
                style={{ background: "#61646C" }}
              ></div>
            </div>

            <p
              className={`max-w-[533px] text-center text-sm leading-relaxed font-medium text-gray-300 md:text-lg lg:text-start`}
            >
              {dict?.aiTech?.demo?.description ??
                "AI Tech Gate is a fully integrated gate of AI-powered beauty technologies designed to enhance user engagement, personalize the shopping experience, and drive conversions. Instead of simply displaying products, these tools provide ultra-personalized experiences through real-time skin analysis, intelligent recommendations, and virtual try-ons."}
            </p>

            {/* <div className="space-y-3 sm:space-y-4">
              {(dict?.aiTech?.demo?.features ?? [
                "Real-time skin analysis and diagnostics",
                "AI-powered product matching algorithms",
                "Seamless integration with existing platforms"
              ]).map((feature: string, index: number) => (
                <div key={index} className={`flex items-center space-x-3 justify-center lg:justify-start`}>
                  <div className="w-2 h-2 rounded-full" style={{background: '#00A196'}}></div>
                  <span className={`text-gray-300 text-sm sm:text-base text-start`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div> */}
          </div>

          {/* Right Visual */}
          <div className="relative row-start-1 lg:col-start-2 lg:row-start-auto">
            <img
              src="/images/hand-robot.png"
              alt="AI-Powered Beauty Tech"
              className="h-auto w-full rounded-2xl mix-blend-lighten"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
