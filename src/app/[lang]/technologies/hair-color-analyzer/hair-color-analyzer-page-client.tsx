"use client";
import BackgroundLayout from "@/components/container/background-layout";
import { Footer } from "@/components/templates/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    ArrowRight,
    Camera,
    CheckCircle,
    Heart,
    Palette,
    Play,
    Sparkles
} from "lucide-react";
import Link from "next/link";

interface HairColorAnalyzerPageClientProps {
  dict: any;
  locale: string;
}

export default function HairColorAnalyzerPageClient({ dict, locale }: HairColorAnalyzerPageClientProps) {
  const t = dict?.hairColorAnalyzer ?? {};
  const tt = (path: any, fallback: string) => path ?? fallback;

  const isRTL = locale === "ar";

  const analyzerFeatures = [
    {
      icon: Palette,
      title: tt(t.features?.items?.[0]?.title, "Hair Color Detection"),
      description: tt(t.features?.items?.[0]?.description, "AI analyzes your natural hair color and undertones with precision"),
      features: t.features?.items?.[0]?.features || ["Color Detection", "Undertone Analysis", "Shade Classification", "Color Depth Assessment"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: tt(t.features?.items?.[1]?.title, "Color Recommendations"),
      description: tt(t.features?.items?.[1]?.description, "Get personalized hair color suggestions that complement your features"),
      features: t.features?.items?.[1]?.features || ["Personalized Colors", "Skin Tone Matching", "Style Compatibility", "Trend Analysis"],
      color: "text-purple-400"
    },
    {
      icon: Camera,
      title: tt(t.features?.items?.[2]?.title, "Virtual Hair Coloring"),
      description: tt(t.features?.items?.[2]?.description, "Try different hair colors virtually with realistic AR technology"),
      features: t.features?.items?.[2]?.features || ["Virtual Try-On", "Real-Time Preview", "Color Simulation", "Photo Capture"],
      color: "text-green-400"
    },
    {
      icon: Heart,
      title: tt(t.features?.items?.[3]?.title, "Maintenance Guide"),
      description: tt(t.features?.items?.[3]?.description, "Learn how to maintain and care for your new hair color"),
      features: t.features?.items?.[3]?.features || ["Care Instructions", "Product Recommendations", "Maintenance Tips", "Color Protection"],
      color: "text-pink-400"
    }
  ];

  const hairColorTypes = [
    {
      title: tt(t.hairColorTypes?.types?.[0]?.title, "Natural Colors"),
      description: tt(t.hairColorTypes?.types?.[0]?.description, "Beautiful natural hair colors that enhance your features"),
      image: "/images/tech/natural-hair-colors.jpg",
      features: t.hairColorTypes?.types?.[0]?.features || ["Brown Shades", "Blonde Tones", "Black Colors", "Red Hues"]
    },
    {
      title: tt(t.hairColorTypes?.types?.[1]?.title, "Fashion Colors"),
      description: tt(t.hairColorTypes?.types?.[1]?.description, "Bold and trendy fashion colors for a unique look"),
      image: "/images/tech/fashion-hair-colors.jpg",
      features: t.hairColorTypes?.types?.[1]?.features || ["Pastel Colors", "Bright Tones", "Ombre Effects", "Highlights"]
    },
    {
      title: tt(t.hairColorTypes?.types?.[2]?.title, "Professional Colors"),
      description: tt(t.hairColorTypes?.types?.[2]?.description, "Sophisticated colors perfect for professional settings"),
      image: "/images/tech/professional-hair-colors.jpg",
      features: t.hairColorTypes?.types?.[2]?.features || ["Classic Browns", "Elegant Blondes", "Sophisticated Reds", "Professional Blacks"]
    },
    {
      title: tt(t.hairColorTypes?.types?.[3]?.title, "Creative Colors"),
      description: tt(t.hairColorTypes?.types?.[3]?.description, "Artistic and experimental hair color combinations"),
      image: "/images/tech/creative-hair-colors.jpg",
      features: t.hairColorTypes?.types?.[3]?.features || ["Rainbow Colors", "Neon Tones", "Gradient Effects", "Artistic Styles"]
    }
  ];

  return (
    <BackgroundLayout dict={dict} locale={locale}>
      <div className="min-h-screen bg-nova-dark text-nova-text-light" dir={isRTL ? "rtl" : "ltr"}>
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2">
                  {tt(t.hero?.badge, "Hair Color Analyzer Technology")}
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  {tt(t.hero?.title, "Find Your Perfect Hair Color")}
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  {tt(t.hero?.description, "Discover the ideal hair color for your skin tone and style with our advanced AI technology. Try different colors virtually and get personalized recommendations for your perfect look.")}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  {tt(t.hero?.analyzeHairColor, "Analyze My Hair Color")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                  <Play className="mr-2 h-5 w-5" />
                  {tt(t.hero?.watchDemo, "Watch Demo")}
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
                {tt(t.features?.title, "Analyzer Features")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.features?.subtitle, "Advanced AI technology for accurate hair color analysis")}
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
                {tt(t.hairColorTypes?.title, "Hair Color Categories")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.hairColorTypes?.subtitle, "Explore different types of hair colors and styles")}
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
                        {tt(t.hairColorTypes?.exploreColors, "Explore Colors")}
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
                {tt(t.cta?.title, "Ready to Find Your Perfect Hair Color?")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                {tt(t.cta?.description, "Discover the hair color that enhances your natural beauty and reflects your personality.")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  {tt(t.cta?.analyzeHairColor, "Analyze My Hair Color")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/technologies">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    {tt(t.cta?.backToTechnologies, "Back to Technologies")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer dict={dict} locale={locale} />
      </div>
    </BackgroundLayout>
  );
}
