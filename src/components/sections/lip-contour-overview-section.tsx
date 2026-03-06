'use client'

import { useState } from 'react';

interface LipContourOverviewSectionProps {
  dict: any;
  locale: string;
}

export default function LipContourOverviewSection({ dict, locale }: LipContourOverviewSectionProps) {
  const [activeTab, setActiveTab] = useState<'whatItIs' | 'whyItMatters'>('whatItIs');
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const isRTL = locale === 'ar';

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
            {dict.lipContourVTO?.hero?.title || "Overview Of The Lip Contour VTO"}
          </h1>
          {dict.lipContourVTO?.hero?.description && (
            <p className="text-lg sm:text-xl text-nova-gray-light font-montserrat max-w-4xl mx-auto">
              {dict.lipContourVTO?.hero?.description}
            </p>
          )}
        </div>

        {/* Placeholder Image/Video Area */}
        <div className="mb-12">
          <div className="w-full flex items-center justify-center">
            {!videoError ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  videoLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoadedData={() => setVideoLoaded(true)}
                onError={() => setVideoError(true)}
              >
                <source src="/videos/lipcontor-vto.mp4" type="video/mp4" />
              </video>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-white/60 font-montserrat text-sm">
                  {isRTL ? "مساحة للفيديو أو الصورة" : "Video/Image Placeholder"}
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
                  {dict.lipContourVTO?.tabs?.whatItIs?.title || "What Is It?"}
                </span>
              ) : (
                <span>
                  {dict.lipContourVTO?.tabs?.whatItIs?.title || "What Is It?"}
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
                  {dict.lipContourVTO?.tabs?.whyItMatters?.title || "Why It Matters?"}
                </span>
              ) : (
                <span>
                  {dict.lipContourVTO?.tabs?.whyItMatters?.title || "Why It Matters?"}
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
                  {dict.lipContourVTO?.tabs?.whatItIs?.content ||
                   "A smart beauty tool that uses AI and AR to map and apply lip liners digitally, with natural, high-fidelity results. It detects the user's natural lip shape and precisely applies virtual liner for a clean, defined finish."}
                </p>
              )}
              {activeTab === 'whyItMatters' && (
                <p>
                  {dict.lipContourVTO?.tabs?.whyItMatters?.content ||
                   "Lip liners define the look and complete the lip experience but shoppers often skip them due to lack of visualization. With real-time previews, users gain confidence, make faster purchase decisions, and are more likely to try bold or unfamiliar styles."}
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