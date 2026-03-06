"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Sparkles, 
  Camera, 
  Eye, 
  Wand2, 
  Star,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function FaceSkinPage() {
  const skinFeatures = [
    {
      icon: Heart,
      title: "Skin Health Analysis",
      description: "Comprehensive analysis of your skin condition and health",
      features: ["Skin Type Detection", "Moisture Levels", "Oil Analysis", "Sensitivity Assessment"],
      color: "text-pink-400"
    },
    {
      icon: Eye,
      title: "Problem Detection",
      description: "AI identifies skin concerns and provides solutions",
      features: ["Acne Detection", "Aging Signs", "Pigmentation", "Texture Analysis"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Personalized Care",
      description: "Custom skincare recommendations based on your skin analysis",
      features: ["Product Matching", "Routine Suggestions", "Ingredient Recommendations", "Treatment Plans"],
      color: "text-purple-400"
    },
    {
      icon: Camera,
      title: "Progress Tracking",
      description: "Monitor your skin improvement over time",
      features: ["Before/After Photos", "Progress Reports", "Skin Scoring", "Improvement Tracking"],
      color: "text-green-400"
    }
  ];

  const skinTypes = [
    {
      title: "Oily Skin",
      description: "Combat excess oil and shine with targeted treatments",
      image: "/images/tech/oily-skin.jpg",
      features: ["Oil Control", "Pore Minimizing", "Matte Finish", "Acne Prevention"]
    },
    {
      title: "Dry Skin",
      description: "Intensive hydration and moisture restoration",
      image: "/images/tech/dry-skin.jpg",
      features: ["Deep Hydration", "Moisture Lock", "Soothing Care", "Barrier Repair"]
    },
    {
      title: "Combination Skin",
      description: "Balance different areas of your face with targeted care",
      image: "/images/tech/combination-skin.jpg",
      features: ["Zone Treatment", "Balance Control", "Multi-Product", "Adaptive Care"]
    },
    {
      title: "Sensitive Skin",
      description: "Gentle care for delicate and reactive skin",
      image: "/images/tech/sensitive-skin.jpg",
      features: ["Gentle Formulas", "Hypoallergenic", "Calming Ingredients", "Protective Care"]
    }
  ];

  return (
    <BackgroundLayout>
      <div className="min-h-screen bg-nova-dark text-nova-text-light">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-pink-500 to-blue-600 text-white px-4 py-2">
                  Face Skin Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Smart Skin Analysis
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Discover your skin's unique needs with our advanced AI technology. 
                  Get personalized skincare recommendations and track your skin's health journey.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  Analyze My Skin
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-nova-dark/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Skin Analysis Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Advanced AI technology for comprehensive skin health assessment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skinFeatures.map((feature, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-6">
                      <div className={`w-16 h-16 rounded-full bg-white/10 flex items-center justify-center ${feature.color} flex-shrink-0`}>
                        <feature.icon className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-oxanium font-bold text-white mb-3">
                          {feature.title}
                        </h3>
                        <p className="text-nova-gray-light font-montserrat mb-4 leading-relaxed">
                          {feature.description}
                        </p>
                        <div className="space-y-2">
                          {feature.features.map((featureItem, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                              <span className="text-white/80 font-montserrat text-sm">
                                {featureItem}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Skin Types Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Skin Types
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Understanding different skin types and their needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skinTypes.map((type, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img 
                      src={type.image} 
                      alt={type.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-oxanium font-bold text-white mb-2">
                        {type.title}
                      </h3>
                      <p className="text-white/90 font-montserrat text-sm">
                        {type.description}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {type.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="bg-white/10 text-white border-white/20">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-pink-600/20 to-blue-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                Ready to Analyze Your Skin?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Discover your skin's unique characteristics and get personalized care recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  Analyze My Skin
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/gate/ai-tech/skin">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    Back to Skin Hub
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </BackgroundLayout>
  );
}
