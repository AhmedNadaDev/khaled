import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export interface ServiceItem {
  id: number | string;
  title: string;
  image: string;
}

interface ServicesCarouselProps {
  title: string;
  description: string;
  items: ServiceItem[];
  isRTL?: boolean; // New Prop
}

export default function ServicesCarousel({
  title,
  description,
  items,
  isRTL = false, // Default to false
}: ServicesCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive resizing
  useEffect(() => {
    const handleResize = () => {
      // lg breakpoint in Tailwind is usually 1024px
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!items || items.length === 0) return null;

  const getOffset = (idx: number) => {
    const length = items.length;
    let offset = (idx - index) % length;

    if (offset > length / 2) offset -= length;
    if (offset < -length / 2) offset += length;

    return offset;
  };

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  // --- CONFIGURATION ---
  // Large screens (default) vs Mobile screens
  const CARD_WIDTH = isMobile ? 320 : 500;
  const CARD_HEIGHT = isMobile ? 400 : 480;

  // Tighter offset for mobile to keep items visible
  const X_OFFSET = isMobile ? 380 : 800;
  const Z_OFFSET = isMobile ? -140 : -220;
  const ANGLE = isMobile ? -25 : -35;

  return (
    <section
      style={{
        background:
          "linear-gradient(180deg, rgba(12, 17, 29, 0) 0%, #0C111D 77.55%)",
      }}
      className="relative mt-24 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden font-sans text-white"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* --- HEADER --- */}
      <div className="relative z-30 mb-10 px-4 text-center md:mb-20">
        <h2 className="font-oxanium text-4xl font-semibold tracking-wide">
          {title}
        </h2>
        <p className="mx-auto mt-3 text-xl font-medium">{description}</p>
      </div>

      {/* --- 3D CAROUSEL --- */}
      <div
        className="perspective-container relative z-10 h-[500px] w-full md:h-[600px]"
        style={{ perspective: "1000px" }}
      >
        {items.map((item, i) => {
          const offset = getOffset(i);
          const isActive = offset === 0;

          // Only render active, immediate left, and immediate right
          // On mobile, we might want to be stricter to save performance, but 1.5 is fine
          if (Math.abs(offset) > 1.5) return null;

          // RTL Logic: If RTL, positive offset (next items) should go to the LEFT (-X)
          const directionMultiplier = isRTL ? -1 : 1;

          return (
            <div
              key={item.id}
              className="absolute top-1/2 left-1/2 transform-gpu will-change-transform"
              style={{
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                zIndex: isActive ? 20 : 10,
                transition: "all 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
                transform: `
                  translate(-50%, -50%) 
                  translateX(${offset * X_OFFSET * directionMultiplier}px) 
                  translateZ(${Math.abs(offset) * Z_OFFSET}px) 
                  rotateY(${offset * ANGLE * directionMultiplier}deg)
                `,
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-gray-900 shadow-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-fill transition-transform duration-700"
                // style={{ transform: isActive ? "scale(1.1)" : "scale(1)" }}
                />

                {/* Overlays for depth */}
                <div className="absolute inset-0 bg-black/20" />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${isActive ? "opacity-0" : "bg-black opacity-60"
                    }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* --- CURVED TEXT TITLE --- */}
      {/* Adjusted maxWidth for mobile so text doesn't cut off awkwardly */}
      <div className="pointer-events-none absolute bottom-16 left-1/2 z-30 w-full max-w-[90vw] -translate-x-1/2 md:bottom-10 md:max-w-[1500px]">
        <div className="transition-opacity duration-300 ease-out">
          <svg viewBox="0 0 1500 250" className="w-full overflow-visible">
            <path id="curve" d="M 0 200 Q 750 80 1500 200" fill="transparent" />

            {/* Added direction="rtl" for correct Arabic character handling in SVG */}
            <text
              className="font-oxanium fill-white text-3xl font-bold tracking-widest uppercase md:text-5xl"
              direction={isRTL ? "rtl" : "ltr"}
            >
              <textPath
                href="#curve"
                startOffset="50%"
                textAnchor="middle"
                style={{
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.8))",
                  transition: "all 0.5s ease",
                  dominantBaseline: "middle",
                }}
              >
                {items[index]?.title}
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* --- CONTROLS --- */}
      {/* In RTL: Left Arrow -> Next Item (because next item is on left) */}
      <div className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-8 text-white/40 md:bottom-10 md:gap-12">
        <button
          onClick={isRTL ? next : prev}
          className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/20 backdrop-blur-sm transition-all hover:scale-110 hover:bg-white hover:text-black active:scale-95 md:h-14 md:w-14"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div className="flex gap-2 md:gap-3">
          {items.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-white md:w-8" : "w-1.5 bg-white/20"
                }`}
            />
          ))}
        </div>

        <button
          onClick={isRTL ? prev : next}
          className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/20 backdrop-blur-sm transition-all hover:scale-110 hover:bg-white hover:text-black active:scale-95 md:h-14 md:w-14"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
