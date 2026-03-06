import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
  locale?: string;
}

function FeatureCard({ title, description, className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-80 flex-col items-start justify-center gap-4 rounded-xl p-4",
        className,
      )}
    >
      <div className="flex w-full flex-col items-start gap-2">
        <h3 className="font-montserrat w-full text-xl leading-[1.5] font-bold text-[#FAFAFA]">
          {title}
        </h3>
        <p className="font-montserrat w-full text-base leading-[1.5] font-normal text-[#F0F1F1]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function TechFeaturesBlusher({
  image,
  locale,
}: {
  image?: string;
  locale?: string;
}) {
  const isRTL = locale === "ar";
 

  const leftColumnFeatures = [
    {
      title: isRTL ? "تحديد ذكي لموقع الخدود" : "Smart Cheek Mapping",
      description: isRTL
        ? "تقوم التقنية بتحليل شكل الوجه ولون البشرة وتحديد منطقة أحمر الخدود تلقائيًا."
        : "Automatically detects cheek area and skin tone for precise application.",
    },
    {
      title: isRTL ? "محاكاة فورية وواقعية" : "Instant & Realistic Simulation",
      description: isRTL
        ? "تطبيق مباشر دون تحميل أو تأخير، ونتائج بصرية دقيقة."
        : "Applies blush instantly with no lag, no downloads, just seamless results.",
    },
    {
      title: isRTL ? "تبديل سريع بين الدرجات" : "Quick Shade Switching",
      description: isRTL
        ? "وردي، خوخي، برونزي... جميع الدرجات بنقرة واحدة."
        : "From pinks to peaches to bronzes, all just one click away.",
    },
  ];

  const rightColumnFeatures = [
    {
      title: isRTL
        ? "توافق مع جميع ألوان البشرة وأشكال الوجوه"
        : "Universal Skin Tone & Face Shape Compatibility",
      description: isRTL
        ? "تجربة مرنة على أي جهاز ومع مختلف ظروف الإضاءة."
        : "Works smoothly across all devices and lighting conditions.",
    },
    {
      title: isRTL ? "مدخلات متعددة" : "Multi-Input Support",
      description: isRTL
        ? "يدعم الكاميرا المباشرة، الصور، والفيديوهات."
        : "Automatically adjusts to any skin tone, lighting environment, and device type for realistic results.",
    },
    {
      title: isRTL ? "لحفظ والمشاركة" : "Save & Share",
      description: isRTL
        ? "يمكن حفظ الإطلالات المفضلة أو مشاركتها مع الآخرين قبل الشراء."
        : "Users can save their augmented look or share it instantly.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0C111D]">
      {/* Main Content Container */}
      <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-24">
        <div className="relative z-10 flex w-full max-w-7xl flex-col items-center justify-end gap-6 lg:flex-row lg:gap-12">
          {/* Content Columns */}
          <div>
            <h1
              className="font-oxanium text-center text-6xl leading-none font-bold tracking-[-0.02em] sm:text-8xl md:text-9xl lg:text-start lg:text-[12rem] xl:text-[13.75rem]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(22, 31, 54, 0.40) 0%, rgba(27, 74, 130, 0.40) 51.38%, rgba(22, 31, 54, 0.40) 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
             {isRTL ? " الميزات " : "Features"}
            </h1>
            <div className="flex w-full max-w-4xl flex-col gap-8 lg:flex-row lg:gap-12">
              {/* Left Column */}
              <div className="flex w-full flex-col gap-8 lg:w-1/2 lg:gap-12">
                {leftColumnFeatures.map((feature, index) => (
                  <FeatureCard
                    key={index}
                    title={feature.title}
                    description={feature.description}
                    className={
                      index === 0 ? "pt-0 pb-4" : index === 2 ? "pt-4 pb-0" : ""
                    }
                  />
                ))}
              </div>

              {/* Right Column */}
              <div className="flex w-full flex-col gap-8 lg:w-1/2 lg:gap-12 lg:pt-16">
                {rightColumnFeatures.map((feature, index) => (
                  <FeatureCard
                    key={index}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fire Background Image */}
        <div className="absolute top-0 left-0 hidden h-full w-full lg:block lg:w-[600px]">
          <div className="relative h-full w-full overflow-hidden rounded-xl">
            <div
              className="h-full w-full rounded-xl opacity-60 shadow-[0_0_50px_10px_rgba(0,0,0,0.7)] lg:opacity-80"
              style={{
                background: `url('${image || "/images/Fire.png"}') center/cover no-repeat`,
                mixBlendMode: "lighten",
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                WebkitMaskComposite: "intersect",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%), linear-gradient(to left, transparent 0%, black 20%, black 80%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              background:
                "linear-gradient(270deg, rgba(12, 17, 29, 0.00) 0%, rgba(12, 17, 29, 0.00) 10.32%, rgba(12, 17, 29, 0.00) 50%, rgba(12, 17, 29, 0.02) 89.05%, #0C111D 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
