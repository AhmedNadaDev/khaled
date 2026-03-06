 

import React from "react";
import Link from "next/link";
import GradientButton from "../button/gradient-button";

interface AngleDetailSectionProps {
  locale: "en" | "ar";
}

export default function AngleDetailSection({
  locale,
}: AngleDetailSectionProps) {
  const [flipped, setFlipped] = React.useState(false);

  const cardData = {
    en: {
      title: "AR Furniture",
      subtitle: "Design your room, in one tap.",
      description:
        "Customers place different furniture items directly in their homes and shop instantly.",
      featuresTitle: "Key Features",
      features: [
        "Full room visualization in AR.",
        "Real-time placement, rotation, and scaling of furniture.",
        "Tap-to-cart for instant shopping.",
        "Works across web, app, or smart devices.",
      ],
      headerTitle: "Every Angle, Every Detail",
      headerDesc:
        "Let customers explore products interactively, building trust before they buy",
      howTitle: "How It Works",
      how: [
        "Each décor item is displayed in an interactive AR preview.",
        "Every product is linked to your live inventory.",
        "Users can place, rotate, and scale items in their real environment.",
        "Add individual pieces or purchase entire sets with a single tap.",
      ],
      explore: "Explore Technology",
      howBtn: "How It Works",
      back: "Back",
    },

    ar: {
      title: "أثاث بالواقع المعزز",
      subtitle: "صمم غرفتك بلمسة واحدة",
      description:
        "يمكن للعملاء وضع قطع الأثاث داخل منازلهم مباشرة والتسوق فورًا.",
      featuresTitle: "المميزات",
      features: [
        "عرض كامل للغرفة بتقنية الواقع المعزز",
        "تحريك وتدوير وتكبير الأثاث في الوقت الحقيقي",
        "إضافة للسلة بضغطة واحدة",
        "يعمل على الويب والتطبيقات والأجهزة الذكية",
      ],
      headerTitle: "كل زاوية، كل تفصيلة",
      headerDesc:
        "دع العملاء يستكشفون المنتجات بشكل تفاعلي، مما يعزز الثقة قبل الشراء",
      howTitle: "كيف يعمل",
      how: [
        "كل قطعة ديكور تُعرض في معاينة تفاعلية بالواقع المعزز",
        "كل منتج مرتبط بالمخزون المباشر",
        "يمكن للمستخدمين تحريك وتدوير وتكبير العناصر",
        "إضافة قطعة أو شراء مجموعة كاملة بضغطة واحدة",
      ],
      explore: "استكشف التقنية",
      howBtn: "كيف يعمل",
      back: "رجوع",
    },
  };
  const t = cardData[locale];

  return (
    <section
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="bg-[#0D0009] px-4 py-16 sm:px-8 lg:px-20"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1100px] text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
          {t.headerTitle}
        </h2>

        <p className="mt-2 text-sm text-gray-300 sm:text-base">
          {t.headerDesc}
        </p>
      </div>

      {/* Main Row */}
      <div className="mx-auto mt-10 flex max-w-[1200px] flex-col gap-8 md:flex-row md:items-start">
        {/* ========== LEFT CARD (FLIP) ========== */}
        <div
          className="relative h-[450px] w-full md:w-[365px]"
          style={{ perspective: 1000 }}
        >
          <div
            className="relative h-full w-full rounded-xl transition-transform duration-[1200ms] ease-in-out"
            style={{
              transformStyle: "preserve-3d",
              WebkitTransformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* ================= FRONT ================= */}
            <div
              className="absolute inset-0 flex flex-col justify-between rounded-xl border border-[#e41d87]/50 p-6 text-white"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                backgroundColor: "rgba(41,16,33,1)",
              }}
            >
              <div className="space-y-3">
                <h3 className="text-center text-lg font-semibold">{t.title}</h3>

                <p className="mt-2 text-center text-xs text-gray-300">
                  {t.subtitle}
                </p>

                <p className="mt-2 text-center text-xs text-gray-300">
                  {t.description}
                </p>

                <h4 className="mt-4 text-center font-semibold">
                  {t.featuresTitle}
                </h4>

                <ul className="ml-5 list-disc space-y-3 text-xs text-gray-300">
                  {t.features.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <Link href="/gate/visualization-tech/product-visualization-suite/3d-view">
                  <GradientButton variant="gradient-maroon" fullWidth>
                    {t.explore}
                  </GradientButton>
                </Link>

                <GradientButton
                  variant="how-it-works"
                  fullWidth
                  onClick={() => setFlipped(true)}
                >
                  {t.howBtn}
                </GradientButton>
              </div>
            </div>

            {/* ================= BACK ================= */}
            <div
              className="absolute inset-0 z-[9999] flex flex-col justify-between rounded-xl border border-[#e41d87]/50 p-6 text-white"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                backgroundColor: "rgba(41,16,33,1)",
              }}
            >
              <div>
                <h4 className="mb-2 text-center font-semibold">{t.howTitle}</h4>

                <ul className="ml-5 list-disc space-y-5 pt-3 text-xs text-gray-300">
                  {t.how.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="z-50 mt-4 flex flex-col gap-2">
                <Link href="/gate/visualization-tech/product-visualization-suite/3d-view">
                  <GradientButton variant="explore-tech" fullWidth>
                    {t.explore}
                  </GradientButton>
                </Link>

                <GradientButton
                  onClick={() => setFlipped(false)}
                  variant="trial-button"
                  fullWidth
                >
                  {t.back}
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
        {/* ========== RIGHT VIDEO PANEL ========== */}
        <div className="relative h-[431px] w-full flex-1 overflow-hidden rounded-xl">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/images/gate/visualization/product-visualization-suite/360.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-red-500/10" />
        </div>
      </div>
    </section>
  );
}
