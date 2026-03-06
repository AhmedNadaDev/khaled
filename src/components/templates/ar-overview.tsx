import React, { useState } from 'react';

interface AROverviewProps {
  title: string;
  videoPlaceholder?: string;
  whatIsTitle: string;
  whatIsContent: string;
  whyMatterTitle: string;
  whyMatterContent: string;
}

export default function AROverview({
  title,
  videoPlaceholder = "16/9",
  whatIsTitle,
  whatIsContent,
  whyMatterTitle,
  whyMatterContent
}: AROverviewProps) {
  const [activeTab, setActiveTab] = useState('what');

  return (
    <div className="min-h-screen bg-[#0d0306] flex items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        <h1 className="text-white text-4xl font-bold text-center mb-12">
          {title}
        </h1>
        
        <div className="bg-white rounded-3xl overflow-hidden mb-8" style={{ aspectRatio: videoPlaceholder }}>
          <div className="w-full h-full relative">
            {/* Checkerboard pattern */}
            <div className="w-full h-full grid grid-cols-12 grid-rows-6">
              {Array.from({ length: 72 }).map((_, i) => {
                const row = Math.floor(i / 12);
                const col = i % 12;
                const isLight = (row + col) % 2 === 0;
                return (
                  <div
                    key={i}
                    className={isLight ? 'bg-white' : 'bg-gray-200'}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('what')}
            className="px-6 py-3 rounded-3xl font-medium transition-all"
            style={{
              background: activeTab === 'what' 
                ? 'linear-gradient(90deg, rgba(74, 255, 53, 0.15) 0%, rgba(50, 254, 111, 0.15) 23%, rgba(24, 254, 173, 0.15) 50%, rgba(8, 254, 213, 0.15) 70%, rgba(2, 254, 228, 0.15) 80%)'
                : 'transparent',
              border: activeTab === 'what' ? 'none' : '2px solid rgb(34, 197, 94)'
            }}
          >
            <span
              style={{
                background: activeTab === 'what'
                  ? 'linear-gradient(90deg, #4AFF35 0%, #32FE6F 23.01%, #18FEAD 50.02%, #08FED5 70.03%, #02FEE4 80.04%)'
                  : 'rgb(34, 197, 94)',
                WebkitBackgroundClip: activeTab === 'what' ? 'text' : 'unset',
                WebkitTextFillColor: activeTab === 'what' ? 'transparent' : 'unset',
                backgroundClip: activeTab === 'what' ? 'text' : 'unset'
              }}
            >
              {whatIsTitle}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('why')}
            className="px-6 py-3 rounded-3xl font-medium transition-all"
            style={{
              background: activeTab === 'why' 
                ? 'linear-gradient(90deg, rgba(74, 255, 53, 0.15) 0%, rgba(50, 254, 111, 0.15) 23%, rgba(24, 254, 173, 0.15) 50%, rgba(8, 254, 213, 0.15) 70%, rgba(2, 254, 228, 0.15) 80%)'
                : 'transparent',
              border: activeTab === 'why' ? 'none' : '2px solid #ECECED',
              color: activeTab === 'why' ? 'transparent' : '#ECECED'
            }}
          >
            <span
              style={{
                background: activeTab === 'why'
                  ? 'linear-gradient(90deg, #4AFF35 0%, #32FE6F 23.01%, #18FEAD 50.02%, #08FED5 70.03%, #02FEE4 80.04%)'
                  : 'transparent',
                WebkitBackgroundClip: activeTab === 'why' ? 'text' : 'unset',
                WebkitTextFillColor: activeTab === 'why' ? 'transparent' : 'unset',
                backgroundClip: activeTab === 'why' ? 'text' : 'unset'
              }}
            >
              {whyMatterTitle}
            </span>
          </button>
        </div>

        <p className="text-gray-300 text-center text-lg leading-relaxed">
          {activeTab === 'what' ? whatIsContent : whyMatterContent}
        </p>
      </div>
    </div>
  );
}