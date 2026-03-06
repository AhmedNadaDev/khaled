"use client";

import GradientButton from "@/components/button/gradient-button";
import Link from "next/link";

interface AIPoweredAssistantSolutionsSectionProps {
  dict?: Record<string, unknown>;
  locale?: string;
}

export default function AIPoweredAssistantSolutionsSection({
  dict,
  locale,
}: AIPoweredAssistantSolutionsSectionProps) {
  const isRTL = locale === "ar";

  const title =
    locale === "en"
      ? ["AI Powered ", "Solutions", " We Provide"]
      : ["نقدم ", "حلول", " المدعومة بالذكاء الاصطناعي"];
  const subtitle =
    locale === "en"
      ? "Seamless AI interactions delivering personalization, guidance, and convenience."
      : "تفاعلات ذكاء اصطناعي سلسة تقدم التخصيص والإرشاد والراحة.";
  const cardTitle =
    locale === "en"
      ? "AI Glam Assistant Suite"
      : "مجموعة مساعد الجمال بالذكاء الاصطناعي";
  const cardDescription =
    locale === "en"
      ? "An intelligent virtual assistant that interacts with users via voice or text, provides instant product recommendations, detailed product information, and supports customers throughout their shopping journey."
      : "مساعد افتراضي ذكي يتفاعل مع المستخدمين عبر الصوت أو النص، ويقدم توصيات فورية للمنتجات ومعلومات تفصيلية عنها، ويدعم العملاء طوال رحلة التسوق.";
  const exploreText = isRTL ? "اكتشف" : "Explore";
  const exploreLink = `/${locale ?? "en"}/gate/ai-assistant/ai-glam-assistant-suite`;

  return (
    <section className="bg-black px-4 pt-5 pb-16 text-white lg:px-20">
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="font-oxanium mb-4 text-center text-2xl font-bold tracking-tight text-white sm:mb-6 sm:text-3xl lg:text-4xl">
            {title[0]}
            <span className="text-[#1DE483]">{title[1]}</span>
            {title[2]}
          </h2>
          <p className="font-montserrat mx-auto max-w-4xl text-center text-sm font-medium text-[#FAFAFA] sm:text-base lg:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Single featured solution card: 5px solid green border, bg #23B26D4D */}
        <div
          className="relative overflow-hidden rounded-2xl"
          style={{
            border: "5px solid #1DE483",
            backgroundColor: "#23B26D4D",
          }}
        >
          {/* Image - no extra padding to avoid gap below */}
          <div className="relative aspect-2/1 w-full overflow-hidden px-8 pt-8 sm:aspect-21/9">
            <img
              src="/images/aI-powered-solutions.png"
              alt={cardTitle}
              className="h-full max-h-[350px] w-full object-cover"
            />
          </div>

          {/* Content: centered title, button, and description; tight spacing under image */}
          <div className="-mt-44 flex flex-col items-center gap-4 px-4 py-5 text-center sm:px-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <h3 className="font-oxanium text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
                {cardTitle}
              </h3>
              <Link href={exploreLink} className="inline-block">
                <GradientButton
                  variant="explore"
                  icon={
                    <svg
                      className={isRTL ? "rotate-180" : ""}
                      width="16"
                      height="20"
                      viewBox="0 0 16 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="solutionsExploreGradient"
                          x1="4.66666"
                          y1="12"
                          x2="11.3364"
                          y2="12"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#4AFF35" />
                          <stop offset="0.23" stopColor="#32FE6F" />
                          <stop offset="0.5" stopColor="#18FEAD" />
                          <stop offset="0.7" stopColor="#08FED5" />
                          <stop offset="0.8" stopColor="#02FEE4" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M4.66666 15.3333L11.3333 8.66663M11.3333 8.66663H4.66666M11.3333 8.66663V15.3333"
                        stroke="url(#solutionsExploreGradient)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                >
                  {exploreText}
                </GradientButton>
              </Link>
            </div>
            <p className="font-montserrat text-center text-sm leading-relaxed text-[#FAFAFA] sm:text-base lg:text-lg">
              {cardDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
