"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Eye, 
  Sparkles, 
  Camera, 
  Heart, 
  Wand2, 
  Star,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function FaceEyebrowPage() {
  const eyebrowFeatures = [
    {
      icon: Eye,
      title: "Eyebrow Shape Analysis",
      description: "AI analyzes your face shape to recommend the perfect eyebrow style",
      features: ["Face Shape Matching", "Symmetry Analysis", "Proportion Assessment", "Style Recommendations"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Virtual Eyebrow Styling",
      description: "Try different eyebrow shapes and styles virtually",
      features: ["Virtual Styling", "Real-Time Preview", "Shape Simulation", "Color Matching"],
      color: "text-purple-400"
    },
    {
      icon: Camera,
      title: "Photo Enhancement",
      description: "Capture photos with your new eyebrow look",
      features: ["High Resolution", "Multiple Angles", "Lighting Effects", "Social Sharing"],
      color: "text-green-400"
    },
    {
      icon: Wand2,
      title: "Professional Guidance",
      description: "Get expert tips and techniques for eyebrow styling",
      features: ["Professional Tips", "Technique Guides", "Product Recommendations", "Maintenance Advice"],
      color: "text-pink-400"
    }
  ];

  const eyebrowStyles = [
    {
      title: "Natural Brows",
      description: "Soft, natural-looking eyebrows that enhance your features",
      image: "/images/tech/natural-brows.jpg",
      features: ["Soft Arch", "Natural Thickness", "Subtle Definition", "Everyday Look"]
    },
    {
      title: "Arched Brows",
      description: "Elegant, high-arched eyebrows for a sophisticated look",
      image: "/images/tech/arched-brows.jpg",
      features: ["High Arch", "Elegant Shape", "Sophisticated", "Formal Occasions"]
    },
    {
      title: "Straight Brows",
      description: "Modern, straight eyebrows for a contemporary style",
      image: "/images/tech/straight-brows.jpg",
      features: ["Straight Line", "Modern Look", "Contemporary", "Youthful"]
    },
    {
      title: "Bold Brows",
      description: "Strong, defined eyebrows that make a statement",
      image: "/images/tech/bold-brows.jpg",
      features: ["Strong Definition", "Bold Shape", "Statement Look", "Confident"]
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
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2">
                  Face Eyebrow Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Perfect Your Eyebrow Shape
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Discover the perfect eyebrow shape for your face with our advanced AI technology. 
                  Try different styles virtually and get professional guidance for the perfect look.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Style My Brows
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
                Eyebrow Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Advanced AI technology for personalized eyebrow styling
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {eyebrowFeatures.map((feature, index) => (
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

        {/* Eyebrow Styles Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Eyebrow Styles
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Explore different eyebrow shapes and styles
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {eyebrowStyles.map((style, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img 
                      src={style.image} 
                      alt={style.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-oxanium font-bold text-white mb-2">
                        {style.title}
                      </h3>
                      <p className="text-white/90 font-montserrat text-sm">
                        {style.description}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {style.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="bg-white/10 text-white border-white/20">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                        Try This Style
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
                Ready to Perfect Your Eyebrow Shape?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Discover the perfect eyebrow style that enhances your natural beauty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Style My Brows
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
