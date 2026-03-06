import Link from "next/link";

export default function AIAssistantReadySection({ dict, locale }: { dict?: any; locale?: string }) {
  const isRTL = locale === 'ar';

  return (
    <section className="py-20 px-4 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="relative border border-green-400/30 rounded-3xl overflow-hidden bg-gradient-to-r from-green-400/10 via-green-500/5 to-green-600/10 backdrop-blur-sm">
          {/* Background dengan checker pattern dan filter hijau */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              filter: "hue-rotate(120deg) saturate(1.5) brightness(0.8)"
            }}
          ></div>

          {/* Content */}
          <div className={`relative z-10 p-12 lg:p-20 space-y-8 text-center`}>
            {/* Badge */}
            <div className={`inline-flex items-center gap-1.5 bg-green-400/20 backdrop-blur-md border border-green-400/30 px-4 py-2 rounded-3xl mx-auto`}>
              <span className="text-green-400 font-sans text-sm font-bold">
                {dict?.aiAssistant?.gateName || "AI Powered Assistant"}
              </span>
              <span className="text-white/90 font-sans text-sm font-medium">
                Gate
              </span>
            </div>

            {/* Main Title */}
            <h2 className={`text-white font-oxanium font-bold text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-center`}>
              {dict?.aiAssistant?.ready?.title || "Ready to empower your platform with AI?"}
            </h2>

            {/* Subtitle */}
            <p className={`text-white font-montserrat text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto text-center`}>
              {dict?.aiAssistant?.ready?.subtitle || "Let's build a smart digital experience that thinks, learns, and engages"}
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-row gap-2 sm:gap-4 items-center pt-4 `}>
              {/* Try Demo Button - dengan gradient hijau */}
              <Link href="/demo-store">
                <button className="relative bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-full px-4 py-2 sm:px-8 sm:py-4 text-white font-montserrat font-bold text-sm sm:text-lg transition-all duration-300 overflow-hidden group">
                  {dict?.hero?.tryDemo || "Try Demo"}
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-green-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>

              {/* Plans & Prices Button - dengan style seperti Contact Us */}
              <Link
                href="/pricing"
                className="bg-nova-dark text-nova-gray-bg font-montserrat relative overflow-hidden rounded-full border-2 border-white/20 px-4 py-2 sm:px-8 sm:py-4 text-center text-sm sm:text-lg font-bold transition-opacity hover:opacity-90"
              >
                {dict.techHero.plansAndPrices}
                <div className="from-secondary via-nova-gray-bg to-secondary absolute right-4 sm:right-8 bottom-0 h-2 sm:h-3 w-20 sm:w-34 bg-gradient-to-r blur-md"></div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
