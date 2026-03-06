'use client'

import { useState, useEffect, useRef } from 'react';

interface LipPlumpOverviewSectionProps {
  dict: any;
  locale: string;
}

export default function LipPlumpOverviewSection({ dict, locale }: LipPlumpOverviewSectionProps) {
  const [activeTab, setActiveTab] = useState<'whatItIs' | 'whyItMatters'>('whatItIs');
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isRTL = locale === 'ar';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
      <section className="py-16 px-4 sm:px-6 lg:px-20 bg-nova-dark">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white mb-6">
              {dict.lipPlumpVTO?.hero?.title || "Overview Of The Lip Plump VTO"}
            </h1>
          </div>

          {/* Video Area */}
          <div className="mb-12" ref={containerRef}>
            <div className="w-full flex items-center justify-center">
              {!videoError ? (
                <>
                  {shouldLoadVideo ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className={`w-full h-full object-cover transition-opacity duration-500 ${
                        videoLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoadedMetadata={() => setVideoLoaded(true)}
                      onCanPlay={() => setVideoLoaded(true)}
                      onError={() => setVideoError(true)}
                    >
                      <source src="/videos/lipplump-vto.mp4" type="video/mp4" />
                    </video>
                  ) : null}
                  {!videoLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm">
                      <div className="text-center">
                        {shouldLoadVideo ? (
                          <>
                            <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                              <svg className="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                            </div>
                            <p className="text-white/60 font-montserrat text-sm">
                              {isRTL ? 'تحميل الفيديو...' : 'Loading video...'}
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500/30 to-cyan-500/30 rounded-full flex items-center justify-center">
                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <p className="text-white/80 font-montserrat text-sm font-medium">
                              {isRTL ? 'جاهز للتشغيل' : 'Ready to play'}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-white/60 font-montserrat text-sm">
                    {isRTL ? "فشل تحميل الفيديو" : "Failed to load video"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Tabs Section */}
          <div className="max-w-4xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
              <button
                onClick={() => setActiveTab('whatItIs')}
                className={`px-6 py-3 rounded-xl font-oxanium font-semibold text-sm transition-all duration-300 relative overflow-hidden ${
                  activeTab === 'whatItIs'
                    ? 'bg-gradient-to-r from-green-500/40 to-cyan-400/40 border border-gray-400'
                    : 'bg-transparent text-white/70 border border-white/20 hover:bg-white/5 hover:text-white'
                }`}
              >
                {activeTab === 'whatItIs' ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                    {dict.lipPlumpVTO?.tabs?.whatItIs?.title || "What is Lip Plump VTO?"}
                  </span>
                ) : (
                  <span>
                    {dict.lipPlumpVTO?.tabs?.whatItIs?.title || "What is Lip Plump VTO?"}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('whyItMatters')}
                className={`px-6 py-3 rounded-xl font-oxanium font-semibold text-sm transition-all duration-300 relative overflow-hidden ${
                  activeTab === 'whyItMatters'
                    ? 'bg-gradient-to-r from-green-500/40 to-cyan-400/40 border border-gray-400'
                    : 'bg-transparent text-white/70 border border-white/20 hover:bg-white/5 hover:text-white'
                }`}
              >
                {activeTab === 'whyItMatters' ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                    {dict.lipPlumpVTO?.tabs?.whyItMatters?.title || "Why It Matters"}
                  </span>
                ) : (
                  <span>
                    {dict.lipPlumpVTO?.tabs?.whyItMatters?.title || "Why It Matters"}
                  </span>
                )}
              </button>
            </div>

            {/* Tab Content */}
            <div className={`text-white font-montserrat text-base sm:text-lg leading-relaxed text-start relative min-h-[120px]`}>
              <div
                key={activeTab}
                className="animate-fade-in"
              >
                {activeTab === 'whatItIs' && (
                  <p>
                    {dict.lipPlumpVTO?.tabs?.whatItIs?.content ||
                     "A smart beauty tool powered by AI and AR that lets users preview lip plumping, augmentation effect and color application in real time, via live camera or uploaded photo or video. It analyzes lip shape and simulates fuller lips instantly and realistically."}
                  </p>
                )}
                {activeTab === 'whyItMatters' && (
                  <p>
                    {dict.lipPlumpVTO?.tabs?.whyItMatters?.content ||
                     "Lip plumping products are popular but many shoppers hesitate due to uncertainty about results. With real-time visualization, users can see exactly how plumping effects will look, boosting confidence and encouraging purchase decisions."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}