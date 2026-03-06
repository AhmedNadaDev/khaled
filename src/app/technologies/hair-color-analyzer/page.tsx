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
  Star, 
  Scissors,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function HairColorAnalyzerPage() {
  const analyzerFeatures = [
    {
      icon: Palette,
      title: "Hair Color Detection",
      description: "AI analyzes your natural hair color and undertones with precision",
      features: ["Color Detection", "Undertone Analysis", "Shade Classification", "Color Depth Assessment"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Color Recommendations",
      description: "Get personalized hair color suggestions that complement your features",
      features: ["Personalized Colors", "Skin Tone Matching", "Style Compatibility", "Trend Analysis"],
      color: "text-purple-400"
    },
    {
      icon: Camera,
      title: "Virtual Hair Coloring",
      description: "Try different hair colors virtually with realistic AR technology",
      features: ["Virtual Try-On", "Real-Time Preview", "Color Simulation", "Photo Capture"],
      color: "text-green-400"
    },
    {
      icon: Heart,
      title: "Maintenance Guide",
      description: "Learn how to maintain and care for your new hair color",
      features: ["Care Instructions", "Product Recommendations", "Maintenance Tips", "Color Protection"],
      color: "text-pink-400"
    }
  ];

  const hairColorTypes = [
    {
      title: "Natural Colors",
      description: "Beautiful natural hair colors that enhance your features",
      image: "/images/tech/natural-hair-colors.jpg",
      features: ["Brown Shades", "Blonde Tones", "Black Colors", "Red Hues"]
    },
    {
      title: "Fashion Colors",
      description: "Bold and trendy fashion colors for a unique look",
      image: "/images/tech/fashion-hair-colors.jpg",
      features: ["Pastel Colors", "Bright Tones", "Ombre Effects", "Highlights"]
    },
    {
      title: "Professional Colors",
      description: "Sophisticated colors perfect for professional settings",
      image: "/images/tech/professional-hair-colors.jpg",
      features: ["Classic Browns", "Elegant Blondes", "Sophisticated Reds", "Professional Blacks"]
    },
    {
      title: "Creative Colors",
      description: "Artistic and experimental hair color combinations",
      image: "/images/tech/creative-hair-colors.jpg",
      features: ["Rainbow Colors", "Neon Tones", "Gradient Effects", "Artistic Styles"]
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
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2">
                  Hair Color Analyzer Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Find Your Perfect Hair Color
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Discover the ideal hair color for your skin tone and style with our advanced AI technology. 
                  Try different colors virtually and get personalized recommendations for your perfect look.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Analyze My Hair Color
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
                Analyzer Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Advanced AI technology for accurate hair color analysis
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {analyzerFeatures.map((feature, index) => (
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

        {/* Hair Color Types Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Hair Color Categories
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Explore different types of hair colors and styles
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {hairColorTypes.map((type, index) => (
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
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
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
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                Ready to Find Your Perfect Hair Color?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Discover the hair color that enhances your natural beauty and reflects your personality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Analyze My Hair Color
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/technologies">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    Back to Technologies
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
