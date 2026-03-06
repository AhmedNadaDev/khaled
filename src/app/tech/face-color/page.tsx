"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Palette, 
  Sparkles, 
  Camera, 
  Heart, 
  Eye, 
  Star,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function FaceColorPage() {
  const colorFeatures = [
    {
      icon: Palette,
      title: "Color Analysis",
      description: "AI analyzes your skin tone and features to determine your perfect colors",
      features: ["Skin Tone Matching", "Undertone Detection", "Color Harmony", "Seasonal Analysis"],
      color: "text-pink-400"
    },
    {
      icon: Eye,
      title: "Eye Color Enhancement",
      description: "Find colors that make your eyes pop and enhance your natural beauty",
      features: ["Eye Color Matching", "Complementary Colors", "Contrast Analysis", "Enhancement Tips"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Personalized Palette",
      description: "Get a custom color palette tailored to your unique features",
      features: ["Custom Palettes", "Color Combinations", "Style Matching", "Occasion Colors"],
      color: "text-purple-400"
    },
    {
      icon: Camera,
      title: "Virtual Color Testing",
      description: "Try on different colors virtually to see how they look on you",
      features: ["Virtual Try-On", "Color Simulation", "Real-Time Preview", "Photo Capture"],
      color: "text-green-400"
    }
  ];

  const colorCategories = [
    {
      title: "Warm Colors",
      description: "Rich, warm tones that complement warm skin undertones",
      image: "/images/tech/warm-colors.jpg",
      features: ["Peach", "Coral", "Gold", "Warm Brown"]
    },
    {
      title: "Cool Colors",
      description: "Cool, crisp tones that enhance cool skin undertones",
      image: "/images/tech/cool-colors.jpg",
      features: ["Navy", "Silver", "Cool Pink", "Cool Gray"]
    },
    {
      title: "Neutral Colors",
      description: "Versatile colors that work with any skin tone",
      image: "/images/tech/neutral-colors.jpg",
      features: ["Beige", "Taupe", "Cream", "Soft Gray"]
    },
    {
      title: "Bold Colors",
      description: "Vibrant, statement colors for special occasions",
      image: "/images/tech/bold-colors.jpg",
      features: ["Bright Red", "Electric Blue", "Vibrant Green", "Bold Purple"]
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
                  Face Color Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Find Your Perfect Colors
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Discover the colors that make you look and feel amazing. 
                  Our AI technology analyzes your skin tone, eye color, and features to create your perfect color palette.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  Find My Colors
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
                Color Analysis Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Advanced AI technology for personalized color recommendations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {colorFeatures.map((feature, index) => (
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

        {/* Color Categories Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Color Categories
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Explore different color families and their effects
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {colorCategories.map((category, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img 
                      src={category.image} 
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-oxanium font-bold text-white mb-2">
                        {category.title}
                      </h3>
                      <p className="text-white/90 font-montserrat text-sm">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {category.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="bg-white/10 text-white border-white/20">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white">
                        Explore Colors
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
                Ready to Find Your Perfect Colors?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Discover the colors that enhance your natural beauty and make you feel confident.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  Find My Colors
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/gate/ai-tech/face">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    Back to Face Hub
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
    </BackgroundLayout>
  );
}
