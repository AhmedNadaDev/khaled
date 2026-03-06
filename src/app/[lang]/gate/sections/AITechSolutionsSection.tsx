"use client";

import { useRef } from 'react';

interface AITechSolutionsSectionProps {
  dict?: {
    aiTech?: {
      solutions?: {
        title?: string;
        subtitle?: string;
        explore?: string;
        items?: Array<{
          title: string;
          description: string;
        }>;
      };
    };
  };
  locale?: string;
}

export default function AITechSolutionsSection({ dict, locale }: AITechSolutionsSectionProps) {
  const isRTL = locale === 'ar';
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 bg-black">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-center mb-8 sm:mb-12">
          <div className={`space-y-4 text-center sm:text-start w-full sm:w-auto sm:text-start`}>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center sm:text-start sm:text-start`}>
              {dict?.aiTech?.solutions?.title ?? "AI Tech Gate Solutions We Provide"}
            </h2>
            <p className={`text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto sm:mx-0 text-center sm:text-start sm:text-start`}>
              {dict?.aiTech?.solutions?.subtitle ?? "Discover intelligent tools for a personalized and unique shopping experience for every user"}
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex space-x-3 mt-6 sm:mt-0 justify-center sm:justify-end">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Solutions Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {(dict?.aiTech?.solutions?.items ?? [
            {
              title: "Skin Hub",
              description: "Tools that help users get personalized skincare recommendations"
            },
            {
              title: "Face Hub",
              description: "Tools to provide makeup and accessory suggestions perfectly"
            },
            {
              title: "Luxe Look",
              description: "A style Match system to search, organize, and enjoy a seamless outfits"
            },
            {
              title: "Voice Fit",
              description: "Tools to provide accessory suggestions"
            },
            {
              title: "Style AI",
              description: "AI-powered styling recommendations for personalized fashion choices"
            },
            {
              title: "Beauty Scanner",
              description: "Advanced skin analysis and beauty product matching technology"
            }
          ]).map((item, index) => {
            const icons = [
              <svg key="skin" className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>,
              <svg key="face" className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>,
              <svg key="luxe" className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
              </svg>,
              <svg key="voice" className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>,
              <svg key="style" className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>,
              <svg key="beauty" className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            ];

            return (
              <div key={index} className="bg-gray-900/50 p-6 hover:bg-gray-900/70 transition-colors min-w-[300px]">
                <div className="aspect-square bg-gray-800 mb-4 flex items-center justify-center">
                  <div className="w-16 h-16 bg-teal-400/20 rounded-full flex items-center justify-center">
                    {icons[index] ?? icons[0]}
                  </div>
                </div>
                <h3 className={`text-xl font-bold text-white mb-2 text-start`}>
                  {item.title}
                </h3>
                <p className={`text-gray-400 text-sm mb-4 text-start`}>
                  {item.description}
                </p>
                <a href="#" className="text-teal-400 hover:text-teal-300 font-medium">
                  {dict?.aiTech?.solutions?.explore ?? "Explore"}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
