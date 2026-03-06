"use client";
import { useEffect, useRef } from "react";


interface BackgroundVideoProps {
  /** Path ke file video (wajib) */
  src: string;
  webmSrc?: string;
  /** Optional: poster image (fallback) */
  poster?: string;
  /** Optional: konten yang tampil di atas video */
  children?: React.ReactNode;
  /** Optional: tambahin overlay gradient? */
  overlay?: boolean;
  /** Optional: mute default (true biar autoplay jalan di semua browser) */
  muted?: boolean;
}


export default function BackgroundVideoContainer({
  src,
  poster = "/poster.jpg",
  children,
  overlay = true,
  muted = true,
  webmSrc,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);


  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;


    // Force autoplay
    const tryPlay = () => video.play().catch(() => { });
    tryPlay();


    const handleInteraction = () => tryPlay();
    document.addEventListener("pointerdown", handleInteraction, { once: true });
    document.addEventListener("keydown", handleInteraction, { once: true });


    return () => {
      document.removeEventListener("pointerdown", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
    };
  }, []);


  return (
    <div className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          muted={muted}
          playsInline
          autoPlay
          loop
          preload="metadata"
          // poster={poster}
          className="w-auto h-auto min-w-full min-h-full object-cover"
        >
          <source src={webmSrc} type="video/webm" />
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>


      {/* Foreground content */}
      <main className="relative text-center w-full">{children}</main>
    </div>
  );
}