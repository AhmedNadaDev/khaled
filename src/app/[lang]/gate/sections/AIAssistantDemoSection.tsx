export default function AIAssistantDemoSection({ dict, locale }: { dict?: any; locale?: string }) {
  const isRTL = locale === 'ar';

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">
          {/* Content */}
          <div className="flex-1 space-y-4 sm:space-y-6 text-center lg:text-start">
            <div className="bg-transparent rounded-xl p-4">
              <div className="space-y-4 sm:space-y-6">
                <h2 className={`font-oxanium font-bold text-3xl sm:text-4xl text-green-400 tracking-tight text-start`}>
                  {dict?.aiAssistant?.demo?.title || "What is AI Powered Assistant Gate"}
                </h2>

                <div className="w-full h-px bg-green-400/30 mx-auto lg:mx-0" style={{maxWidth: '200px'}}></div>

                <p className={`font-montserrat text-lg sm:text-xl text-white leading-relaxed text-start`}>
                  {dict?.aiAssistant?.demo?.description || "An AI-driven suite of tools that revolutionizes digital Navigation, Shopping and Customer Service through voice and chat-based interactions. Using (AI) and natural language processing (NLP), it helps users discover products, compare options, and checkout with confidence, all via seamless conversational interfaces."}
                </p>
              </div>
            </div>
          </div>

          {/* Video/Image */}
          <div className="flex-1">
            <div className="aspect-video rounded-3xl border-4 border-green-400/30 overflow-hidden bg-gradient-to-br from-green-400/20 to-green-600/20">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/94778a06dc49753f1d03c1166b314aa1a3a5b1ee?width=1060"
                alt="AI Assistant Technology Demo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
