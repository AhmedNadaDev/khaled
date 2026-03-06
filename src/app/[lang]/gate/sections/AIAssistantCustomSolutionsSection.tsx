"use client";
import { Bot, Sparkles, Target, Zap } from "lucide-react";

interface AIAssistantCustomSolutionsSectionProps {
  dict?: any;
  locale?: string;
}

export default function AIAssistantCustomSolutionsSection({
  dict,
  locale,
}: AIAssistantCustomSolutionsSectionProps) {
  const isRTL = locale === "ar";

  // Use translations or fallback to original text
  const translatedSolutions = dict?.aiAssistant?.customSolutions?.items || [];
  const fallbackSolutions = [
    {
      title: "AI Perfumes Assistant",
      description:
        "Helps customers discover scents by mood, occasion, or season, while explaining notes, families, and gifting options in an easy, relatable way.",
      icon: Sparkles,
    },
    {
      title: "AI Makeup Assistant",
      description:
        "Guides users in exploring makeup products by explaining finishes, coverage, and application tips while helping them navigate your catalog with ease.",
      icon: Bot,
    },
    {
      title: "AI Skincare Assistant",
      description:
        "Provides routine guidance, explains ingredients in simple terms, and recommends products based on user-stated goals like hydration or brightening.",
      icon: Target,
    },
    {
      title: "AI Beauty Assistant",
      description:
        "Combines both makeup & skincare categories into one journey, suggesting routines, complementary products, and tips from skin prep to final look.",
      icon: Zap,
    },
  ];

  const solutions =
    translatedSolutions.length > 0 ? translatedSolutions : fallbackSolutions;

  return (
    <section className="boxed-section relative overflow-hidden bg-black py-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 h-20 w-20 rounded-full bg-[#19c974]/20 blur-xl"></div>
        <div className="absolute top-40 right-20 h-32 w-32 rounded-full bg-[#19c974]/10 blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 h-24 w-24 rounded-full bg-[#19c974]/15 blur-xl"></div>
      </div>

      <div className="relative z-10">
        {/* Top Section - AI Custom Industry Assistant */}
        <div className={`mb-20 flex flex-col items-center gap-16 lg:flex-row`}>
          {/* Left Side - Text */}
          <div className="flex-1 space-y-6">
            <div className="rounded-xl bg-transparent p-4">
              <h2
                className={`font-oxanium mb-6 text-start text-4xl font-semibold text-white`}
                dangerouslySetInnerHTML={{
                  __html:
                    dict?.aiAssistant?.customIndustry?.title ??
                    '<span class="text-[#19c974]">AI Custom Industry</span> Assistant',
                }}
              />
              <p
                className={`font-montserrat text-start text-xl leading-relaxed text-white/80`}
              >
                {dict?.aiAssistant?.customIndustry?.description ??
                  "Beyond beauty, our AI can be fully trained to serve any industry — from fashion, jewelry, and luxury retail to medical care, banking, hospitality, and more. With customizable knowledge bases, conversational flows, and multilingual capabilities, it adapts seamlessly to your brand's tone and business needs."}
              </p>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex flex-1 justify-center">
            <div className="relative w-full max-w-md">
              <video
                src="/images/gate/AI Powered Assistant/6440215_Animation_AI_3840x2160.mp4"
                autoPlay
                loop
                muted
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>

        {/* Bottom Section - AI Powered Solutions We Provide */}
        <div>
          {/* Header */}
          <div className="mb-16 text-center">
            <h2
              className="font-oxanium mb-6 text-center text-4xl font-semibold tracking-tight text-white"
              dangerouslySetInnerHTML={{
                __html:
                  dict?.aiAssistant?.solutions?.title ??
                  'AI Powered <span class="text-[#19c974]">Solutions</span> We Provide',
              }}
            />
            <p className="font-montserrat mx-auto max-w-4xl text-center text-xl text-white/80">
              {dict?.aiAssistant?.solutions?.subtitle ??
                "Personalize, guide, and enhance your customers experiences while boosting engagement and conversions"}
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {solutions.map((solution: any, index: number) => {
              const IconComponent = solution.icon || Bot;
              return (
                <div
                  key={index}
                  className={`group border border-white/20 bg-black/40 p-8 transition-all duration-300 hover:bg-black/60 ${
                    index % 2 === 0 ? "border-r-0" : ""
                  } ${index < 2 ? "border-b-0" : ""}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#19c974]/20 transition-colors duration-300 group-hover:bg-[#19c974]/30">
                      <IconComponent className="h-6 w-6 text-[#19c974]" />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-oxanium mb-3 text-start text-xl font-semibold text-white`}
                      >
                        {solution.title}
                      </h3>
                      <p
                        className={`font-montserrat text-start leading-relaxed text-white/80`}
                      >
                        {solution.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
