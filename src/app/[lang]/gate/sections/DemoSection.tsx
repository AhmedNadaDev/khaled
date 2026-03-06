interface DemoSectionProps {
  dict?: any;
  locale: string;
}

export default function DemoSection({ dict, locale }: DemoSectionProps) {
  return (
    <section className="lg:px-40 px-4 py-2">
      <div>
        <div className="flex flex-col items-center gap-8 text-center sm:gap-12 md:gap-16 lg:flex-row lg:text-start">
          {/* Content */}
          <div className="flex-1 space-y-4 sm:space-y-6">
            <div className="rounded-xl bg-transparent p-3 sm:p-4">
              <div className="max-w-[460px] space-y-3">
                <h2 className="font-oxanium text-vto-text-light sm:border-b sm:border-[#61646C] sm:pb-[12px] text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                  {locale === "ar" ? (
                    <>
                      ما هي تقنية <span className="text-[#4AA0F7] sm:text-[#0C6FCE]">VTO</span>؟
                    </>
                  ) : (
                    <>
                      What is <span className="text-[#4AA0F7] sm:text-[#0C6FCE]">VTO</span>{" "}
                      Technology?
                    </>
                  )}
                </h2>

                <div className="bg-vto-border h-px w-full hidden sm:block"></div>

                <p className="font-montserrat text-[#FAFAFA] text-xs leading-relaxed sm:text-base md:text-lg lg:text-xl">
                  {dict?.vto?.demo?.description ??
                    "Virtual Try-On (VTO) technology allows users to digitally try products in real-time using augmented reality (AR), artificial intelligence (AI), and camera-based recognition, uploaded image or video. Customers can see how Make-up, Accessories will look in real life without physical interaction."}
                </p>
              </div>
            </div>
          </div>

          {/* Video/Image */}
          <div className="w-full flex-1 px-6 md:px-0">
            <div className="from-vto-border/20 to-vto-dark aspect-video overflow-hidden rounded-[8px] border-3 border-[#2E4657] sm:border-[#1A2746] bg-gradient-to-br sm:rounded-3xl sm:border-4">
              <img
                src="/images/demo.gif"
                alt="VTO Technology Demo"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
