interface AIAssistantIntroSectionProps {
  dict?: any;
  locale?: string;
}

export default function AIAssistantIntroSection({ dict, locale }: AIAssistantIntroSectionProps) {
  const isRTL = locale === 'ar';
  return (
    <section className="boxed-section bg-black">
      <div>
        {/* What Is AI Assistant Gate */}
        <div className={`flex flex-col lg:flex-row items-center py-20`}>
          {/* Left Side - Text */}
          <div className="flex-1 space-y-6">
            <div className="bg-transparent rounded-xl p-4">
              <h2 className="font-oxanium font-semibold text-4xl text-white mb-6">
                What Is <span className="text-[#19c974]">AI Assistant Gate?</span>
              </h2>
              <p className={`font-montserrat text-xl text-white/80 leading-relaxed text-start`}>
                {dict?.aiAssistant?.intro?.description ?? "AI Assistant Gate is a comprehensive suite of intelligent automation tools that helps businesses streamline operations, enhance customer experiences, and make data-driven decisions. Using advanced AI, machine learning, and natural language processing, it transforms how businesses interact with customers and manage internal processes."}
              </p>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 relative">
            <div className="relative">
              <img
                src="/images/gate/ai-assistant/Video (1).png"
                alt="AI Assistant Demo"
                className="w-full h-auto rounded-xl"
                style={{
                  WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                  WebkitMaskComposite: 'intersect',
                  maskImage: 'linear-gradient(to top, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                  maskComposite: 'intersect'
                }}
              />
            </div>
          </div>
        </div>
        {/* Solutions We Provide */}
        <div>
          <div className="text-center mb-12">
            <h2 className="font-oxanium font-semibold text-4xl text-white mb-6 text-center">
              <span className="text-[#19c974]">AI Assistant</span> Gate <span className="text-white">Solutions We Provide</span>
            </h2>
            <p className="font-montserrat text-lg font-medium text-white/80 text-center">
              {dict?.aiAssistant?.intro?.solutionsDescription ?? "A complete set of AI-powered solutions that automate and enhance your business operations."}
            </p>
          </div>

          {/* Main Visual Frame */}
          <div>
            <div className="relative rounded-2xl border-2 border-[#19c974] py-8 md:px-20 px-4 bg-black/20 backdrop-blur-sm">
              {/* Full Image */}
              <div className="mb-8">
                <img
                  src="/images/gate/ai-assistant/section.png"
                  alt="AI Assistant Suite"
                  className="w-full h-auto rounded-xl"
                />
              </div>

              {/* AI Assistant Suite */}
              <div className="rounded-xl p-6 text-center">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <h3 className="font-oxanium font-semibold text-3xl text-white">
                    AI Assistant Suite
                  </h3>
                  <button className="bg-[#19c974] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#19c974]/80 transition-colors">
                    Explore →
                  </button>
                </div>
                <p className="font-montserrat text-white/90 text-lg">
                  Smart automation, customer support, and business intelligence in one platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
