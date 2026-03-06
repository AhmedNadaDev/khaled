"use client";

interface WhyChooseSectionProps {
  locale: string;
  isArabic: boolean;
}

export default function WhyChooseSection({ locale, isArabic }: WhyChooseSectionProps) {
  const t = (en: string, ar: string) => (isArabic ? ar : en);

  return (
    <section className="relative w-full overflow-hidden bg-[#0C111D]">
      {/* Top fade */}
      <div className="pointer-events-none absolute top-0 left-0 h-32 w-full bg-gradient-to-b from-[#0C111D] to-transparent z-10" />
      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-b from-transparent to-[#0C111D] z-10" />
      {/* Background Video */}
      <video className="absolute inset-0 h-full w-full object-cover" src="/videos/videowhybg.mp4" autoPlay loop muted playsInline />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0C111D]/60" />

      <div className="relative z-20 mx-auto max-w-[1136px] px-4 py-20 lg:px-0">
        {/* Title */}
        <h2 className="mb-16 text-center text-white text-5xl font-semibold font-['Oxanium'] capitalize leading-[60px]">
          {t("Why Choose Novagates for Build Games?", "لماذا تختار نوفاجيتس لبناء الألعاب؟")}
        </h2>

        {/* ── DESKTOP (lg+) ── */}
        <div className="hidden lg:block relative">
          {/* Vertical line connecting all circles */}
          <div className="absolute left-1/2 top-0 h-full w-[5px] -translate-x-1/2 bg-[#061B33] z-0" />
          {/* ROW 1 — Image left | 01 center | text right */}
          <div className="flex items-start gap-0 mb-0">
            {/* Image 1 — left half */}
            <div className="w-[calc(50%-40px)]">
              <img src="/images/services/game/why1.png" alt="why1" className="w-full h-[270px] rounded-[8px] object-cover" />
            </div>
            {/* Center — 01 circle */}
            <div className="w-[80px] flex justify-center pt-3 flex-shrink-0 relative">

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B6FA8]">
                <span className="text-white text-2xl font-semibold font-['Oxanium'] leading-8">01</span>
              </div>
            </div>
            {/* Text 01 — right half */}
            <div className="w-[calc(50%-40px)] pt-3 flex flex-col gap-2">
              <h3 className="text-white text-3xl font-semibold font-['Oxanium'] capitalize leading-9">
                {t("End-to-End Development", "تطوير شامل من البداية للنهاية")}
              </h3>
              <p className="text-white text-base font-medium font-['Montserrat'] leading-6">
                {t("From concept, storyboarding, and design to launch, updates, and ongoing support.", "من الفكرة والقصة المصورة والتصميم حتى الإطلاق والتحديثات والدعم المستمر.")}
              </p>
            </div>
          </div>

          {/* ROW 2 — text left | 02 center | Image right */}
          <div className="flex items-start gap-0  mt-16">
            {/* Text 02 — left half */}
            <div className="w-[calc(50%-40px)] pt-16 flex flex-col gap-2">
              <h3 className="text-white text-3xl font-semibold font-['Oxanium'] capitalize leading-9">
                {t("Cross-Platform & Immersive", "متعدد المنصات وغامر")}
              </h3>
              <p className="text-white text-base font-medium font-['Montserrat'] leading-6">
                {t("Games built for iOS, Android, PC, consoles, and VR, with stunning visuals powered by Unity and Unreal.", "ألعاب مبنية لـ iOS وAndroid والكمبيوتر ووحدات التحكم والواقع الافتراضي بمرئيات مذهلة.")}
              </p>
            </div>
            {/* Center — 02 circle */}
            <div className="w-[80px] flex justify-center pt-12 flex-shrink-0 relative">

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B6FA8]">
                <span className="text-white text-2xl font-semibold font-['Oxanium'] leading-8">02</span>
              </div>
            </div>
            {/* Image 2 — right half */}
            <div className="w-[calc(50%-40px)]">
              <img src="/images/services/game/why2.png" alt="why2" className="w-full h-[270px] rounded-[8px] object-cover" />
            </div>
          </div>

          {/* ROW 3 — Image left | 03 center | text right */}
          <div className="flex items-start gap-0 mt-12">
            {/* Image 3 — left half */}
            <div className="w-[calc(50%-40px)]">
              <img src="/images/services/game/why3.png" alt="why3" className="w-full h-[270px] rounded-[8px] object-cover" />
            </div>
            {/* Center — 03 circle */}
            <div className="w-[80px] flex justify-center pt-16 flex-shrink-0 relative">

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B6FA8]">
                <span className="text-white text-2xl font-semibold font-['Oxanium'] leading-8">03</span>
              </div>
            </div>
            {/* Text 03 — right half */}
            <div className="w-[calc(50%-40px)] pt-20 flex flex-col gap-2">
              <h3 className="text-white text-3xl font-semibold font-['Oxanium'] capitalize leading-9">
                {t("Engaging & Interactive", "جذاب وتفاعلي")}
              </h3>
              <p className="text-white text-base font-medium font-['Montserrat'] leading-6">
                {t("Balanced gameplay mechanics, AR/VR integration, multiplayer, and social features for lasting retention.", "ميكانيكا لعب متوازنة، تكامل AR/VR، ولاعبين متعددين وميزات اجتماعية للاحتفاظ بالمستخدمين.")}
              </p>
            </div>
          </div>

          {/* ROW 4 — text left | 04 center | Image right */}
          <div className="flex items-start gap-0 mt-4">
            {/* Text 04 — left half */}
            <div className="w-[calc(50%-40px)] pt-24 flex flex-col gap-2">
              <h3 className="text-white text-3xl font-semibold font-['Oxanium'] capitalize leading-9">
                {t("Built for Growth", "مبني للنمو")}
              </h3>
              <p className="text-white text-base font-medium font-['Montserrat'] leading-6">
                {t("Smart monetization models, scalable architecture, and continuous enhancements to maximize revenue.", "نماذج تحقيق دخل ذكية، بنية قابلة للتوسع، وتحسينات مستمرة لتعظيم الإيرادات.")}
              </p>
            </div>
            {/* Center — 04 circle */}
            <div className="w-[80px] flex justify-center pt-28 flex-shrink-0 relative">

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B6FA8]">
                <span className="text-white text-2xl font-semibold font-['Oxanium'] leading-8">04</span>
              </div>
            </div>
            {/* Image 4 — right half */}
            <div className="w-[calc(50%-40px)]">
              <img src="/images/services/game/why4.png" alt="why4" className="w-full h-[270px] rounded-[8px] object-cover" />
            </div>
          </div>
        </div>

        {/* ── MOBILE ── */}
        <div className="flex flex-col gap-10 lg:hidden">
          {[
            { id: "01", en: "End-to-End Development", ar: "تطوير شامل من البداية للنهاية", descEn: "From concept, storyboarding, and design to launch, updates, and ongoing support.", descAr: "من الفكرة والقصة المصورة والتصميم حتى الإطلاق والتحديثات والدعم المستمر.", img: "/images/services/game/why1.png" },
            { id: "02", en: "Cross-Platform & Immersive", ar: "متعدد المنصات وغامر", descEn: "Games built for iOS, Android, PC, consoles, and VR, with stunning visuals powered by Unity and Unreal.", descAr: "ألعاب مبنية لـ iOS وAndroid والكمبيوتر ووحدات التحكم والواقع الافتراضي بمرئيات مذهلة.", img: "/images/services/game/why2.png" },
            { id: "03", en: "Engaging & Interactive", ar: "جذاب وتفاعلي", descEn: "Balanced gameplay mechanics, AR/VR integration, multiplayer, and social features for lasting retention.", descAr: "ميكانيكا لعب متوازنة، تكامل AR/VR، ولاعبين متعددين وميزات اجتماعية للاحتفاظ بالمستخدمين.", img: "/images/services/game/why3.png" },
            { id: "04", en: "Built for Growth", ar: "مبني للنمو", descEn: "Smart monetization models, scalable architecture, and continuous enhancements to maximize revenue.", descAr: "نماذج تحقيق دخل ذكية، بنية قابلة للتوسع، وتحسينات مستمرة لتعظيم الإيرادات.", img: "/images/services/game/why4.png" },
          ].map((f) => (
            <div key={f.id} className="flex flex-col gap-4">
              <img src={f.img} alt={f.en} className="w-full h-56 rounded-[8px] object-cover" />
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#1B6FA8]">
                  <span className="text-white text-2xl font-semibold font-['Oxanium']">{f.id}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-white text-2xl font-semibold font-['Oxanium'] capitalize leading-8">{isArabic ? f.ar : f.en}</div>
                  <div className="text-white text-base font-medium font-['Montserrat'] leading-6">{isArabic ? f.descAr : f.descEn}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}