  "use client";

  interface GameProcessSectionProps {
    locale: string;
    isArabic: boolean;
  }

  const stepsEn = [
    { num: "1", title: "Concept & Planning", desc: "Define the gameplay, target audience, and platform strategy." },
    { num: "2", title: "Art & Design", desc: "Create characters, environments, & UI with artistic precision." },
    { num: "3", title: "Development", desc: "Build the game using the best technologies for stability & power." },
    { num: "4", title: "Testing & Balancing", desc: "Ensure smooth play, fix bugs, and refine difficulty levels." },
    { num: "5", title: "Deployment", desc: "Deploy to app stores or marketplaces with Ads assets." },
    { num: "6", title: "Post-Launch", desc: "Keep the game fresh and players engaged over time." },
  ];

  const stepsAr = [
    { num: "1", title: "التصور والتخطيط", desc: "تحديد طريقة اللعب والجمهور المستهدف واستراتيجية المنصة." },
    { num: "2", title: "الفن والتصميم", desc: "إنشاء الشخصيات والبيئات وواجهة المستخدم بدقة فنية." },
    { num: "3", title: "التطوير", desc: "بناء اللعبة باستخدام أفضل التقنيات للاستقرار والقوة." },
    { num: "4", title: "الاختبار والموازنة", desc: "ضمان سلاسة اللعب وإصلاح الأخطاء وضبط مستويات الصعوبة." },
    { num: "5", title: "النشر", desc: "النشر على متاجر التطبيقات أو الأسواق مع أصول الإعلانات." },
    { num: "6", title: "ما بعد الإطلاق", desc: "الحفاظ على جدة اللعبة وإشراك اللاعبين بمرور الوقت." },
  ];

  export default function GameProcessSection({ locale, isArabic }: GameProcessSectionProps) {
    const steps = isArabic ? stepsAr : stepsEn;

    return (
      <section className="relative w-full bg-gray-950 py-16">
         {/* Full Width S-Curve */}
 <svg
  className="absolute inset-0 w-full h-full pointer-events-none "
    viewBox="0 0 1440 340"
    fill="none"
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="waveGradient" x1="0" y1="0" x2="1440" y2="0">
        <stop offset="0%" stopColor="white" stopOpacity="0.8" />
        <stop offset="50%" stopColor="white" stopOpacity="0.8" />
        <stop offset="100%" stopColor="white" stopOpacity="0.4" />
      </linearGradient>

      <filter id="glow">
        <feGaussianBlur stdDeviation="0 " result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <path
      d="M0 200 
         C 400 50, 440 320, 700 310
         S 1100 20, 1400 260
         S 1200 320, 1920 320"
      stroke="url(#waveGradient)"
      strokeWidth="3"
      strokeLinecap="round"
      filter="url(#glow)"
    />
  </svg>
        {/* Decorative dots */}
        <div className="pointer-events-none absolute inset-0">
          {[
            [860,860],[776,740],[939,733],[1173,754],[1282,831],[1300,666],[1294,550],
            [1250,456],[1223,280],[1091,349],[969,296],[866,367],[782,343],[854,553],
            [403,630],[512,707],[530,542],[524,426],[661,288],[480,332],[453,155],
            [321,225],[199,172],[96,243],[12,219],[84,429],[480,893],[396,773],
            [559,766],[793,787],[902,864],[920,699],[914,583],[1051,446],[870,489],
            [843,313],[711,382],[589,329],[486,400],[402,376],[474,586],[218,552],
            [327,629],[345,464],[339,348],[476,211],[295,254],[268,78],[136,147],[14,94],
          ].map(([l, t], i) => (
            <div key={i} className="absolute w-1.5 h-1.5 opacity-40 bg-zinc-300/10 rounded-full"
              style={{ left: `${l}px`, top: `${t}px` }} />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1136px] px-4 lg:px-0">
          {/* Title */}
          <h2 className="mb-12 text-center text-white text-4xl font-semibold font-['Oxanium'] capitalize leading-tight lg:text-5xl lg:leading-[60px]">
            {isArabic ? "عملية تطوير الألعاب لدينا" : "Our Game Development Process"}
          </h2>

          {/* Desktop S-curve layout */}
          <div className="relative hidden lg:block w-full h-[440px]">





            {/* Step 1 — top left */}
            <div className="absolute" style={{ left: "-30px", top: "30px" }}>
              <div className="flex items-start gap-3">
                <span className="text-white text-5xl font-semibold font-['Oxanium'] leading-none">1</span>
                <div>
                  {steps[0] && (
                    <>
                      <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{steps[0].title}</div>
                      <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5 max-w-[180px]">{steps[0].desc}</div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Step 2 — bottom left */}
            <div className="absolute" style={{ left: "-30px", top: "270px" }}>
              <div className="flex items-start gap-3">
                <span className="text-white text-5xl font-semibold font-['Oxanium'] leading-none">2</span>
                <div>
                  {steps[1] && (
                    <>
                      <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{steps[1].title}</div>
                      <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5 max-w-[180px]">{steps[1].desc}</div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Step 3 — center top */}
            <div className="absolute" style={{ left: "420px", top: "80px" }}>
              <div className="flex items-start gap-3">
                <span className="text-white text-5xl font-semibold font-['Oxanium'] leading-none">3</span>
                <div>
                  {steps[2] && (
                    <>
                      <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{steps[2].title}</div>
                      <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5 max-w-[170px]">{steps[2].desc}</div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Step 4 — center bottom */}
            <div className="absolute" style={{ left: "390px", top: "300px" }}>
              <div className="flex items-start gap-3">
                <span className="text-white text-5xl font-semibold font-['Oxanium'] leading-none">4</span>
                <div>
                  {steps[3] && (
                    <>
                      <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{steps[3].title}</div>
                      <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5 max-w-[190px]">{steps[3].desc}</div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Step 5 — top right */}
            <div className="absolute" style={{ right: "-20px", top: "30px" }}>
              <div className="flex items-start gap-3">
                <span className="text-white text-5xl font-semibold font-['Oxanium'] leading-none">5</span>
                <div>
                  {steps[4] && (
                    <>
                      <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{steps[4].title}</div>
                      <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5 max-w-[180px]">{steps[4].desc}</div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Step 6 — bottom right */}
            <div className="absolute" style={{ right: "-20px", top: "270px" }}>
              <div className="flex items-start gap-3">
                <span className="text-white text-5xl font-semibold font-['Oxanium'] leading-none">6</span>
                <div>
                  {steps[5] && (
                    <>
                      <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{steps[5].title}</div>
                      <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5 max-w-[180px]">{steps[5].desc}</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile layout */}
          <div className="flex flex-col gap-8 lg:hidden">
            {steps.map((step) => (
              <div key={step.num} className="flex items-start gap-4">
                <span className="text-white text-4xl font-semibold font-['Oxanium'] leading-none flex-shrink-0">{step.num}</span>
                <div>
                  <div className="text-white text-lg font-semibold font-['Oxanium'] capitalize leading-7">{step.title}</div>
                  <div className="text-white/70 text-sm font-medium font-['Montserrat'] leading-5">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }