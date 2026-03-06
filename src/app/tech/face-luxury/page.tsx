"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, 
  Sparkles, 
  Camera, 
  Heart, 
  Star, 
  Gem,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function FaceLuxuryPage() {
  const luxuryFeatures = [
    {
      icon: Crown,
      title: "Luxury Analysis",
      description: "AI analyzes your features to create luxurious, high-end looks",
      features: ["Premium Styling", "Luxury Brands", "High-End Products", "Exclusive Looks"],
      color: "text-yellow-400"
    },
    {
      icon: Sparkles,
      title: "Premium Virtual Try-On",
      description: "Experience luxury products and styles with advanced AR technology",
      features: ["Luxury Simulation", "Premium Quality", "Exclusive Styles", "High-End Experience"],
      color: "text-purple-400"
    },
    {
      icon: Gem,
      title: "Exclusive Collections",
      description: "Access to exclusive luxury collections and limited edition items",
      features: ["Limited Editions", "Exclusive Access", "Premium Collections", "VIP Experience"],
      color: "text-pink-400"
    },
    {
      icon: Star,
      title: "Personal Luxury Stylist",
      description: "Get personalized luxury styling advice from AI experts",
      features: ["Personal Stylist", "Luxury Advice", "Premium Recommendations", "Exclusive Tips"],
      color: "text-blue-400"
    }
  ];

  const luxuryCategories = [
    {
      title: "Luxury Makeup",
      description: "High-end makeup looks with premium products and techniques",
      image: "/images/tech/luxury-makeup.jpg",
      features: ["Premium Brands", "Luxury Techniques", "High-End Products", "Exclusive Looks"]
    },
    {
      title: "Luxury Skincare",
      description: "Premium skincare routines with luxury products and treatments",
      image: "/images/tech/luxury-skincare.jpg",
      features: ["Premium Products", "Luxury Treatments", "High-End Routines", "Exclusive Access"]
    },
    {
      title: "Luxury Accessories",
      description: "Elegant accessories that add luxury and sophistication to your look",
      image: "/images/tech/luxury-accessories.jpg",
      features: ["Premium Jewelry", "Luxury Watches", "High-End Bags", "Exclusive Pieces"]
    },
    {
      title: "Luxury Hairstyles",
      description: "Sophisticated hairstyles with premium styling and products",
      image: "/images/tech/luxury-hairstyles.jpg",
      features: ["Premium Styling", "Luxury Products", "High-End Techniques", "Exclusive Styles"]
    }
  ];

  return (
    <BackgroundLayout dict={defaultTechLaunchDict} locale="en">
      <div className="min-h-screen bg-nova-dark text-nova-text-light">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-yellow-500 to-pink-600 text-white px-4 py-2">
                  Face Luxury Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Experience Luxury Beauty
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Indulge in luxury beauty experiences with our premium AI technology. 
                  Discover high-end looks, exclusive products, and sophisticated styling that reflects your refined taste.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-yellow-600 to-pink-600 hover:from-yellow-700 hover:to-pink-700 text-white px-8 py-4 text-lg">
                  Explore Luxury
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
                Luxury Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Premium AI technology for luxury beauty experiences
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {luxuryFeatures.map((feature, index) => (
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

        {/* Luxury Categories Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Luxury Categories
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Explore premium luxury beauty experiences
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {luxuryCategories.map((category, index) => (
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
                      <Button className="w-full bg-gradient-to-r from-yellow-600 to-pink-600 hover:from-yellow-700 hover:to-pink-700 text-white">
                        Explore Luxury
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
            <div className="bg-gradient-to-r from-yellow-600/20 to-pink-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                Ready to Experience Luxury Beauty?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Indulge in premium beauty experiences that reflect your sophisticated taste.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-yellow-600 to-pink-600 hover:from-yellow-700 hover:to-pink-700 text-white px-8 py-4 text-lg">
                  Explore Luxury
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/gate/ai-tech/luxe">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    Back to Luxe Hub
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
