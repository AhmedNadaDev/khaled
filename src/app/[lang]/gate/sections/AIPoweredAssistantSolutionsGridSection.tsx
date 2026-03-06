"use client";

interface CardItem {
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

const CARDS: CardItem[] = [
  {
    titleEn: "AI Perfumes Assistant",
    titleAr: "مساعد العطور بالذكاء الاصطناعي",
    descriptionEn:
      "Helps customers discover scents by mood, occasion, or season, while explaining notes, families, and gifting options in an easy, relatable way.",
    descriptionAr:
      "يساعد العملاء على اكتشاف العطور حسب المزاج أو المناسبة أو الموسم، مع شرح النوتات والعائلات وخيارات الهدايا بأسلوب سهل وقريب.",
  },
  {
    titleEn: "AI Makeup Assistant",
    titleAr: "مساعد المكياج بالذكاء الاصطناعي",
    descriptionEn:
      "Guides users in exploring makeup products by explaining finishes, coverage, and application tips while helping them navigate your catalog with ease.",
    descriptionAr:
      "يرشد المستخدمين في استكشاف منتجات المكياج من خلال شرح النهايات والتغطية ونصائح التطبيق مع مساعدتهم على التنقل في الكتالوج بسهولة.",
  },
  {
    titleEn: "AI Skincare Assistant",
    titleAr: "مساعد العناية بالبشرة بالذكاء الاصطناعي",
    descriptionEn:
      "Provides routine guidance, explains ingredients in simple terms, and recommends products based on user-stated goals like hydration or brightening.",
    descriptionAr:
      "يوفر إرشادات للروتين، ويشرح المكونات بمصطلحات بسيطة، ويوصي بالمنتجات بناءً على أهداف المستخدم مثل الترطيب أو الإشراق.",
  },
  {
    titleEn: "AI Beauty Assistant",
    titleAr: "مساعد الجمال بالذكاء الاصطناعي",
    descriptionEn:
      "Combines both makeup & skincare categories into one journey, suggesting routines, complementary products, and tips from skin prep to final look.",
    descriptionAr:
      "يجمع بين فئتي المكياج والعناية بالبشرة في رحلة واحدة، مع اقتراح روتينات ومنتجات مكملة ونصائح من تحضير البشرة إلى المظهر النهائي.",
  },
];

interface AIPoweredAssistantSolutionsGridSectionProps {
  dict?: Record<string, unknown>;
  locale?: string;
}

export default function AIPoweredAssistantSolutionsGridSection({
  locale,
}: AIPoweredAssistantSolutionsGridSectionProps) {
  const isRTL = locale === "ar";

  const titleBefore = locale === "en" ? "AI Powered " : "نقدم ";
  const titleHighlight = locale === "en" ? "Solutions" : "حلول";
  const titleAfter =
    locale === "en" ? " We Provide" : " المدعومة بالذكاء الاصطناعي";

  const subtitle =
    locale === "en"
      ? "Personalize, guide, and enhance your customers experiences while boosting engagement and conversions"
      : "خصص وارشد وحسّن تجارب عملائك مع تعزيز التفاعل والتحويلات";

  return (
    <section className="bg-black px-4 py-10 pb-20 text-white lg:px-20">
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="mb-12 text-center lg:mb-16">
          <h2 className="font-oxanium mb-4 text-center text-2xl font-semibold tracking-tight text-white sm:mb-6 sm:text-3xl lg:text-4xl">
            {titleBefore}
            <span className="text-[#1DE483] capitalize">{titleHighlight}</span>
            {titleAfter}
          </h2>
          <p className="font-montserrat font-regular mx-auto max-w-6xl text-center text-sm text-[#ECECEDB2] sm:text-base lg:text-lg">
            {subtitle}
          </p>
        </div>

        <div
          className="-mt-3 overflow-hidden rounded-2xl bg-black"
          style={{
            border: "1px solid #85888E",
          }}
        >
          <div className="grid grid-cols-1 grid-rows-4 sm:grid-cols-2 sm:grid-rows-2">
            {CARDS.map((card, index) => {
              const isFirstCol = index % 2 === 0;
              const hasBottomBorder = index < 3;
              return (
                <div
                  key={index}
                  className={`p-6 sm:p-8 ${hasBottomBorder ? "border-b-2 border-[#85888E]" : ""} ${index === 2 ? "sm:border-b-0" : ""} ${isFirstCol ? "sm:border-r-2 sm:border-[#85888E]" : ""}`}
                >
                  <h3
                    className={`font-oxanium mb-3 text-lg font-semibold text-white sm:text-2xl ${isRTL ? "text-right" : "text-left"}`}
                  >
                    {isRTL ? card.titleAr : card.titleEn}
                  </h3>
                  <p
                    className={`font-montserrat text-sm leading-relaxed text-[#F0F1F1B2] sm:text-lg ${isRTL ? "text-right" : "text-left"}`}
                  >
                    {isRTL ? card.descriptionAr : card.descriptionEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
