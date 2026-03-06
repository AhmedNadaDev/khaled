"use client";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Footer } from "@/components/templates/footer";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function Page() {
  return (
    <div className="min-h-screen bg-nova-dark text-nova-text-light">
      <div className="absolute inset-0 w-full h-full">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Image at top */}
          <div className="mb-12">
            <div className="aspect-[3/2] max-w-2xl mx-auto bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-2xl border border-white/10 flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-2xl flex items-center justify-center">
                <div className="text-4xl">🧠</div>
              </div>
            </div>
          </div>
          
          {/* Content below image - split into 2 columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Title and Buttons */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                The Technology Behind Personality Finder
              </h1>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                  View Technology
                </Button>
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                  Try Demo
                </Button>
              </div>
            </div>
            
            {/* Right Column - Description */}
            <div>
              <p className="text-xl text-nova-gray-light font-montserrat leading-relaxed">
                Personality Finder technology combines AI and facial analysis to provide accurate, real-time personality assessment based on facial features and expressions. It helps brands offer personalized recommendations by understanding each user's unique personality traits, enhancing the shopping experience with tailored insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-20 bg-nova-dark/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white text-center mb-16">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Descriptions */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-oxanium font-bold text-white">
                  Facial Expression Analysis
                </h3>
                <p className="text-nova-gray-light font-montserrat leading-relaxed">
                  The system uses advanced AI to analyze facial expressions, micro-expressions, and emotional indicators to understand personality traits and behavioral patterns.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-oxanium font-bold text-white">
                  Trait Recognition
                </h3>
                <p className="text-nova-gray-light font-montserrat leading-relaxed">
                  AI algorithms identify key personality traits such as openness, conscientiousness, extraversion, agreeableness, and neuroticism based on facial features and expressions.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-oxanium font-bold text-white">
                  Personalized Insights
                </h3>
                <p className="text-nova-gray-light font-montserrat leading-relaxed">
                  Based on the personality analysis, the system provides personalized recommendations for products, styles, and experiences that match the user's personality profile.
                </p>
              </div>
            </div>
            
            {/* Right Column - Visual Flow Diagram */}
            <div className="flex flex-col items-center space-y-6">
              <div className="w-full max-w-sm space-y-6">
                {/* Facial Expression Analysis */}
                <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-xl p-6 border border-green-500/30">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-400" />
                    <div>
                      <h4 className="text-lg font-oxanium font-bold text-white">Facial Expression Analysis</h4>
                      <p className="text-sm text-green-300">Emotional Detection</p>
                    </div>
                  </div>
                </div>
                
                {/* Connector Line */}
                <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-blue-500 mx-auto"></div>
                
                {/* Trait Recognition */}
                <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-blue-400" />
                    <div>
                      <h4 className="text-lg font-oxanium font-bold text-white">Trait Recognition</h4>
                      <p className="text-sm text-blue-300">Personality Mapping</p>
                    </div>
                  </div>
                </div>
                
                {/* Connector Line */}
                <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 mx-auto"></div>
                
                {/* Personalized Insights */}
                <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-xl p-6 border border-purple-500/30">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-purple-400" />
                    <div>
                      <h4 className="text-lg font-oxanium font-bold text-white">Personalized Insights</h4>
                      <p className="text-sm text-purple-300">Tailored Recommendations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <Footer dict={defaultTechLaunchDict} locale="en" />
    </div>
  );
}
