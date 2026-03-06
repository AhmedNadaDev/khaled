"use client";

import React from 'react';
import { Sparkles, Brain, Mic, Eye, Zap, Users } from 'lucide-react';

export function LandingFeatures() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Hyper-Realistic VTO",
      description: "Deliver lifelike virtual try-ons—from lips to lashes to hair with precision and speed. Our VTO engines offer unmatched realism that enhances confidence and boosts conversions"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Personalization",
      description: "From skin analysis to persona styling, our AI modules recommend the perfect product or look in seconds personalized, predictive, and beautifully on-brand"
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Voice & Speech Tech",
      description: "Enable hands-free beauty discovery through natural voice commands and real-time shopping assistants. Your users speak; our tech listens and responds"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Immersive Visualization",
      description: "Showcase every detail with rich AR and 360° visuals. Let customers explore textures, shades, and dimensions with cinematic clarity—anytime, anywhere"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Seamless Integration",
      description: "Plug into any platform with SDKs, APIs, and no-code tools. Whether you're building a mobile app or enhancing in-store mirrors, Novagates fits right in"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Support That Scales With You",
      description: "We don't just deliver technology—we partner with you. From onboarding to innovation, our expert team is here 24/7 to help you grow and glow"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-block text-sm text-red-800 font-semibold tracking-wider">
              Features
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-semibold text-zinc-900 mb-6">
            Unlock the Full Power of Beauty Tech
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Effortless integration. Immersive experiences. Scalable intelligence.
            <br />
            Novagates gives your brand everything it needs to lead in the next era of digital beauty.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center hover:transform hover:scale-105 transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto border-2 border-gray-100 rounded-2xl flex items-center justify-center text-red-800 group-hover:shadow-lg group-hover:shadow-zinc-500/25 transition-all duration-300">
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};