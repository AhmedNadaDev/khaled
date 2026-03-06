import { useEffect, useRef, useState } from "react";

import GradientButton from "../button/gradient-button";
import Image from "next/image";
import Link from "next/link";
import NovaGatesNavbar from "../nav/navbar";
import Tag from "../Tag";

// --- STYLES FOR STARS (Injected directly so no tailwind config needed) ---
const starStyles = `
  /* Keyframe for twinkling glowing stars */
  @keyframes twinkle-glow {
    0%, 100% { 
      opacity: 0.2; 
      transform: scale(0.5); 
    }
    50% { 
      opacity: 1; 
      transform: scale(1.2);
      box-shadow: 0 0 6px #fff, 0 0 10px #ffffff80; /* The Glow Effect */
    }
  }

  /* Keyframe for shooting stars across the screen */
  @keyframes shooting-star {
    0% {
      transform: rotate(45deg) translateX(0);
      opacity: 0;
    }
    5% {
      opacity: 1;
    }
    100% {
      transform: rotate(45deg) translateX(150vh); /* Move far across screen */
      opacity: 0;
    }
  }

  .star-particle {
    position: absolute;
    border-radius: 50%;
    background: white;
    animation-name: twinkle-glow;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
  }

  .shooting-star-tail {
    position: absolute;
    width: 150px; /* Length of tail */
    height: 1px;
    /* Gradient creates the fading head and tail effect */
    background: linear-gradient(to right, transparent 0%, white 50%, transparent 100%);
    animation-name: shooting-star;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    opacity: 0; /* Start invisible */
  }
`;

/**
 * StarsBackground Component
 * Handles the generation and rendering of dynamic stars.
 */
const StarsBackground = () => {
  // Use state to hold star data to ensure it matches between server/client render
  const [twinklingStars, setTwinklingStars] = useState<any[]>([]);
  const [shootingStars, setShootingStars] = useState<any[]>([]);

  useEffect(() => {
    // 1. Generate Twinkling particles
    const particleCount = 70; // Adjust number of stars
    const newParticles = Array.from({ length: particleCount }).map((_, i) => {
      const size = Math.random() * 2 + 1 + "px"; // Random size 1px - 3px
      return {
        id: i,
        style: {
          top: Math.random() * 100 + "%",
          left: Math.random() * 100 + "%",
          width: size,
          height: size,
          // Randomize animation duration and delay so they don't pulse in sync
          animationDuration: Math.random() * 3 + 2 + "s", // 2s to 5s
          animationDelay: Math.random() * 5 + "s",
        },
      };
    });
    setTwinklingStars(newParticles);

    // 2. Generate Shooting Stars
    const shootingStarCount = 4; // Keep this number low so it's special
    const newShooters = Array.from({ length: shootingStarCount }).map(
      (_, i) => ({
        id: i,
        style: {
          // Start them mostly off-screen top/left
          top: Math.random() * -50 + "%",
          left: Math.random() * 100 + "%",
          // Long delays and durations so they appear periodically
          animationDuration: Math.random() * 5 + 5 + "s", // 5s to 10s speed
          animationDelay: Math.random() * 10 + "s", // Wait up to 10s to start
        },
      }),
    );
    setShootingStars(newShooters);
  }, []);

  return (
    // Container positioned between bg image and content. pointer-events-none is crucial.
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <style>{starStyles}</style>

      {/* Render Twinkling Stars */}
      {twinklingStars.map((star) => (
        <div key={star.id} className="star-particle" style={star.style} />
      ))}

      {/* Render Shooting Stars */}
      {shootingStars.map((star) => (
        <div
          key={"shoot-" + star.id}
          className="shooting-star-tail"
          style={star.style}
        />
      ))}
    </div>
  );
};

/**
 * VirtualTryOnTyping.jsx (Main Component)
 */
interface HeroTypingProps {
  dict: any;
  locale: string;
}

export default function HeroTyping({ dict, locale }: HeroTypingProps) {
  const [phrases, setPhrases] = useState<string[]>([]);
  const isRTL = locale === "ar";

  // --- CONFIGURATION ---
  const colorAssets = [
    { color: "#3b82f6", imgPath: "/images/blue.png" },
    { color: "#06b6d4", imgPath: "/images/cyan.png" },
    { color: "#ef4444", imgPath: "/images/red.png" },
    { color: "#22c55e", imgPath: "/images/green.png" },
    { color: "#a855f7", imgPath: "/images/purple.png" },
  ];

  // Config timings
  const config = {
    typingSpeed: 100,
    deletingSpeed: 50,
    pauseAfterTyping: 3000,
    pauseAfterDeleting: 500,
  };

  const [display, setDisplay] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [caretOn, setCaretOn] = useState(true);

  const mounted = useRef(true);

  // Load phrases
  useEffect(() => {
    if (dict?.hero?.typingPhrases) {
      setPhrases(dict.hero.typingPhrases);
    }
  }, [dict]);

  // --- TYPING LOOP ---
  useEffect(() => {
    if (!phrases.length) return;

    mounted.current = true;
    let typingTimer;

    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (!isDeleting) {
      typingTimer = setTimeout(() => {
        setDisplay(currentPhrase.slice(0, display.length + 1));

        if (display.length + 1 === currentPhrase.length) {
          setTimeout(() => {
            if (!mounted.current) return;
            setIsDeleting(true);
          }, config.pauseAfterTyping);
        }
      }, config.typingSpeed);
    } else {
      typingTimer = setTimeout(() => {
        setDisplay(currentPhrase.slice(0, Math.max(0, display.length - 1)));

        if (display.length - 1 <= 0) {
          setIsDeleting(false);
          setPhraseIndex((p) => (p + 1) % phrases.length);

          setTimeout(() => {
            if (!mounted.current) return;
          }, config.pauseAfterDeleting);
        }
      }, config.deletingSpeed);
    }

    return () => clearTimeout(typingTimer);
  }, [display, isDeleting, phraseIndex, phrases]);

  // Caret Blink
  useEffect(() => {
    const blink = setInterval(() => setCaretOn((s) => !s), 500);
    return () => clearInterval(blink);
  }, []);

  // Current Assets
  const currentIndex = phraseIndex % colorAssets.length;
  const currentAsset = colorAssets[currentIndex];

  const caretStyle = {
    boxShadow: `0 0 8px ${currentAsset.color}, 0 0 18px ${currentAsset.color}66`,
    backgroundColor: currentAsset.color,
    transition: "all 1000ms ease",
    opacity: caretOn ? 1 : 0,
  };

  if (!dict) return <div className="min-h-screen bg-black" />;

  return (
    <div
      className={`relative flex min-h-[90vh] flex-col overflow-hidden md:min-h-[120vh] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* --- BACKGROUND IMAGE STACK (Z-index 0) --- */}
      <div className="absolute inset-0 z-0">
        {colorAssets.map((asset, index) => (
          <div
            key={asset.imgPath}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <Image
              src={asset.imgPath}
              alt={`Portal background ${asset.color}`}
              fill
              className={`object-cover object-[center_bottom] ${isRTL ? "-scale-x-100" : ""}`}
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {/* --- NEW: DYNAMIC STARS BACKGROUND (Z-index 10) --- */}
      {/* Positioned above images, below content overlays */}
      <StarsBackground />

      {/* Bottom gradient (Z-index 20) */}
      <NovaGatesNavbar dict={dict} locale={locale} />

      {/* Main Content (Z-index 30) */}
      <div className="boxed-section relative z-30 flex items-center justify-center pt-16 pb-10">
        <div
          className={`text-center ${isRTL ? "lg:text-right" : "lg:text-left"}`}
        >
          {/* Badge */}
          <Tag
            highlightLast
            normalText={dict.hero.subtitle.split(" ")[0]}
            highlightedText={dict.hero.subtitle.split(" ").slice(1).join(" ")}
          />

          {/* Heading */}
          <h1 className="font-oxanium mb-6 text-3xl font-semibold text-white sm:text-5xl lg:text-7xl">
            {dict.hero.title}{" "}
            <span className="relative inline-block whitespace-nowrap">
              {display}
              <span
                className="ml-1 inline-block h-8 w-1.5 translate-y-1 rounded-sm align-baseline"
                style={caretStyle}
              />
            </span>
          </h1>

          {/* Subtext */}
          <p className="font-oxanium mx-auto mb-10 max-w-3xl text-lg text-white/90 sm:text-xl lg:mx-0 lg:text-2xl">
            {dict.hero.description}
          </p>

          {/* Buttons */}
          <div
            className={`flex justify-center gap-4 lg:justify-start`}
          >
            <Link href="/demo-store" className="flex-1 min-[450px]:flex-none">
              <GradientButton variant="gradient1" className="hidden min-[450px]:block">
                {dict.hero.tryDemo}
              </GradientButton>
              <GradientButton variant="gradient1" size="sm" className="min-[450px]:hidden" fullWidth>
                {dict.hero.tryDemo}
              </GradientButton>
            </Link>

            <Link href="/contact" className="flex-1 min-[450px]:flex-none">
              <GradientButton variant="gradient2" className="hidden min-[450px]:block">
                {dict.hero.contactUs}
              </GradientButton>
              <GradientButton variant="gradient2" size="sm" className="min-[450px]:hidden" fullWidth>
                {dict.hero.contactUs}
              </GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
