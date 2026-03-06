"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";

/* ---------------------------------
   Configuration & Styles
---------------------------------- */
// 1. Cyan, 2. Green, 3. Orange, 4. Red
const STEP_COLORS = ["#06b6d4", "#22c55e", "#f97316", "#ef4444"];

const PIN_SIZE = 36;
const PIN_RADIUS = PIN_SIZE / 2;
const PIN_GAP = 32;

/* ---------------------------------
   Mobile Detection
---------------------------------- */
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
};

/* ---------------------------------
   Pin Component
---------------------------------- */
const CardPin = ({
  pinRef,
  color,
}: {
  pinRef: (el: HTMLDivElement | null) => void;
  color: string;
}) => (
  <div
    ref={pinRef}
    className="absolute left-[55%] z-20 flex h-[20px] w-[20px] -translate-x-1/2 items-center justify-center rounded-full md:left-1/2 md:h-[36px] md:w-[36px]"
    style={
      {
        top: -(PIN_RADIUS + PIN_GAP / 2) + 50,
        backgroundColor: "#D9D9D9",
        // Pass the specific color as a CSS variable for the animation to use
        "--pin-color": color,
        animation: "glow-pulse-pin 3s infinite ease-in-out",
      } as CSSProperties
    }
  >
    <div
      className="h-[12px] w-[12px] rounded-full shadow-inner md:h-[22px] md:w-[22px]"
      style={{
        backgroundColor: color,
        boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3)",
      }}
    />
  </div>
);

/* ---------------------------------
   Math Helpers
---------------------------------- */
function offsetPoint(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  distance: number,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);

  if (!len) return { x: x1, y: y1 };

  return {
    x: x1 + (dx / len) * distance,
    y: y1 + (dy / len) * distance,
  };
}

/* ---------------------------------
   Main Component
---------------------------------- */
interface UnlockPotentialSectionProps {
  locale: string;
}

export default function UnlockPotentialSection({
  locale,
}: UnlockPotentialSectionProps) {
  const isRTL = locale === "ar";
  const isMobile = useIsMobile();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pinRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [pathData, setPathData] = useState<
    {
      d: string;
      start: { x: number; y: number };
      end: { x: number; y: number };
    }[]
  >([]);

  const steps = [
    {
      id: "01",
      title: isRTL ? "تواصل معنا" : "Connect",
      description: isRTL
        ? "تواصل معنا عبر موقعنا الإلكتروني، البريد الإلكتروني، أو مكالمة استكشافية. شاركنا أهدافك، تحدياتك، ورؤيتك، ونحن مستعدون للاستماع والتوجيه."
        : "Reach out through our website, email, or a discovery call. Share your goals, challenges, and vision, we're ready to listen and guide.",
      rotate: "-rotate-[16deg]",
    },
    {
      id: "02",
      title: isRTL ? "اكتشف" : "Explore",
      description: isRTL
        ? "سنرشدك عبر بواباتنا التقنية الخمس القوية ونساعدك في اختيار الباقة المناسبة أو الحزمة المخصصة لاحتياجاتك."
        : "We'll walk you through our five powerful tech gates and help you choose the right package or custom bundle for your needs.",
      rotate: "rotate-[16deg]",
    },
    {
      id: "03",
      title: isRTL ? "اشترك" : "Subscribe",
      description: isRTL
        ? "اختر باقتك ووقع الاتفاقية. سواء كانت دورة شهرية أو سنوية أو مشروع إطلاق لمرة واحدة، نقدم خططاً مرنة وخيارات قابلة للتوسع."
        : "Pick your package and sign the agreement. Whether it's a monthly, or annual cycle or a one-time launch project, we offer flexible plans and scalable options.",
      rotate: "-rotate-[16deg]",
    },
    {
      id: "04",
      title: isRTL ? "انطلق" : "Kick Off",
      description: isRTL
        ? "فريقنا يبدأ العمل. سيتم تخصيص مدير حساب مخصص لك، وستحصل على تحديثات منتظمة، وتجربة تعاون سلسة من اليوم الأول."
        : "Our team gets to work. You'll be assigned a dedicated account manager, get regular updates, and experience a smooth collaboration from day one.",
      rotate: "rotate-[16deg]",
    },
  ];

  /* ---------------------------------
      Path Calculation
  ---------------------------------- */
  useEffect(() => {
    // if (isMobile) return;

    const calculate = () => {
      if (!containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const nextPathData: typeof pathData = [];

      for (let i = 0; i < steps.length - 1; i++) {
        const a = pinRefs.current[i];
        const b = pinRefs.current[i + 1];
        if (!a || !b) continue;

        const ar = a.getBoundingClientRect();
        const br = b.getBoundingClientRect();

        const A = {
          x: ar.left - containerRect.left + ar.width / 2,
          y: ar.top - containerRect.top + ar.height / 2,
        };

        const B = {
          x: br.left - containerRect.left + br.width / 2,
          y: br.top - containerRect.top + br.height / 2,
        };

        const start = offsetPoint(A.x, A.y, B.x, B.y, PIN_RADIUS / 6);
        const end = offsetPoint(B.x, B.y, A.x, A.y, PIN_RADIUS / 6);

        const isLTR = end.x > start.x;
        // const dx = Math.abs(end.x - start.x);
        // const dy = Math.abs(end.y - start.y);

        const dx = B.x - A.x;
        const dy = B.y - A.y;

        const horizontalPull = 0.88;
        const verticalPull = 0.1;

        const cp1 = {
          x: start.x + dx * (isMobile ? -0.8 * 5 : horizontalPull),
          y: start.y + dy * (isMobile ? -0.2 : verticalPull),
        };

        const cp2 = {
          x: end.x - dx * (isMobile ? 0.8 * 5 : horizontalPull),
          y: end.y - dy * (isMobile ? -0.2 : verticalPull),
        };
        nextPathData.push({
          d: `M ${start.x} ${start.y} C ${cp1.x} ${cp1.y}, ${cp2.x} ${cp2.y}, ${end.x} ${end.y}`,
          start,
          end,
        });
      }

      setPathData(nextPathData);
    };

    calculate();
    const timeout = setTimeout(calculate, 100);
    window.addEventListener("resize", calculate);

    return () => {
      window.removeEventListener("resize", calculate);
      clearTimeout(timeout);
    };
  }, [isMobile, steps.length, isRTL]);

  /* ---------------------------------
      Render
  ---------------------------------- */
  return (
    <section
      className="relative overflow-hidden pt-32 pb-14"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <style jsx global>{`
        @keyframes glow-pulse-pin {
          0%,
          100% {
            /* GREY STATE */
            transform: translate(-50%, 0) scale(1);
            filter: grayscale(100%); /* Removes all color */
            box-shadow: 0 0 0 rgba(0, 0, 0, 0);
            opacity: 0.8;
          }
          50% {
            /* COLOR STATE */
            transform: translate(-50%, 0) scale(1.15);
            filter: grayscale(0%); /* Restores original color */
            /* Use the CSS variable we passed in the CardPin style */
            box-shadow:
              0 0 15px var(--pin-color),
              0 0 30px var(--pin-color);
            opacity: 1;
          }
        }
        @keyframes glow-pulse-line {
          0%,
          100% {
            opacity: 0.2;
            stroke-width: 2px;
            filter: grayscale(100%);
          }
          50% {
            opacity: 1;
            stroke-width: 3px;
            filter: grayscale(0%);
          }
        }
      `}</style>

      <div ref={containerRef} className="relative mx-auto max-w-[1280px] px-4">
        <div className="relative">
          {/* {!isMobile && ( */}
          <svg
            className="pointer-events-none absolute top-0 left-0 z-0"
            width="100%"
            height="2000"
            style={{ overflow: "visible", direction: "ltr" }}
          >
            <defs>
              {pathData.map((p, i) => (
                <linearGradient
                  key={`grad-${i}`}
                  id={`gradient-${i}`}
                  gradientUnits="userSpaceOnUse"
                  x1={p.start.x}
                  y1={p.start.y}
                  x2={p.end.x}
                  y2={p.end.y}
                >
                  <stop offset="0%" stopColor={STEP_COLORS[i]} />
                  <stop offset="100%" stopColor={STEP_COLORS[i + 1]} />
                </linearGradient>
              ))}
            </defs>

            {pathData.map((p, i) => (
              <path
                key={i}
                d={p.d}
                fill="none"
                stroke={`url(#gradient-${i})`}
                strokeDasharray="8 4"
                strokeLinecap="round"
                style={{
                  animation: "glow-pulse-line 3s infinite ease-in-out",
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </svg>

          <div className="relative z-10 flex flex-col gap-32 md:gap-16 lg:gap-4">
            <div className="pointer-events-none absolute top-40 -left-80 z-10 h-[400px] w-full max-w-[800px] rounded-full bg-[#4AA0F7] opacity-10 blur-[120px]"></div>
            <div className="pointer-events-none absolute top-96 -right-80 z-10 h-[400px] w-full max-w-[800px] rounded-full bg-[#4AA0F7] opacity-10 blur-[120px]"></div>

            {steps.map((s, i) => {
              const even = i % 2 === 1;
              const pinColor = STEP_COLORS[i];

              return (
                <div
                  key={s.id}
                  className={`flex w-full ${
                    isMobile
                      ? "justify-center"
                      : even
                        ? "justify-end pe-24"
                        : "justify-start ps-24"
                  }`}
                >
                  <div
                    className={`relative flex h-[230px] w-[270px] flex-col items-center justify-end rounded-[12px] border p-3 transition-transform duration-500 hover:scale-[1.02] md:min-h-[380px] md:w-[480px] md:scale-[1] md:p-6 lg:min-h-[310px] lg:w-[390px] lg:p-5 ${s.rotate}`}
                  >
                    <CardPin
                      pinRef={(el) => (pinRefs.current[i] = el)}
                      color={pinColor!}
                    />

                    <div className="rounded-lg border border-white/40 bg-white/10 p-2 backdrop-blur-[20px] md:mt-12 md:rounded-[22px] md:px-6 md:py-4 lg:mt-8 lg:rounded-[18px] lg:px-5 lg:py-4">
                      <div className="font-oxanium mb-2 text-lg text-white md:text-3xl lg:text-2xl">
                        {s.id}
                      </div>
                      <h3 className="font-oxanium mb-2 text-lg font-semibold text-white md:text-3xl lg:text-2xl">
                        {s.title}
                      </h3>
                      <p className="font-montserrat text-xs text-white/50 md:text-xl lg:text-base">
                        {s.description}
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
