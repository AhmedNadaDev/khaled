"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  Camera, 
  Wand2, 
  Eye, 
  Heart, 
  Zap,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function BeautyMeetTechPage() {
  const techInnovations = [
    {
      icon: Camera,
      title: "AI-Powered Analysis",
      description: "Advanced computer vision analyzes facial features and skin characteristics",
      features: ["Facial Recognition", "Skin Analysis", "Feature Detection", "Color Matching"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Virtual Try-On",
      description: "Real-time virtual application of makeup and accessories",
      features: ["Real-time Rendering", "Realistic Application", "Multiple Products", "Photo/Video Capture"],
      color: "text-pink-400"
    },
    {
      icon: Wand2,
      title: "Personalized Recommendations",
      description: "AI-driven suggestions based on your unique features and preferences",
      features: ["Custom Suggestions", "Trend Analysis", "Style Matching", "Product Discovery"],
      color: "text-purple-400"
    },
    {
      icon: Eye,
      title: "Augmented Reality",
      description: "Immersive AR experiences that blend digital and physical beauty",
      features: ["AR Filters", "3D Visualization", "Interactive Experiences", "Social Sharing"],
      color: "text-green-400"
    }
  ];

  const beautyTech = [
    {
      title: "Smart Makeup Applications",
      description: "Technology that revolutionizes how we apply and experience makeup",
      image: "/images/beauty-tech/smart-makeup.jpg",
      features: ["Virtual Application", "Color Matching", "Technique Guidance", "Product Testing"]
    },
    {
      title: "Skincare Innovation",
      description: "Advanced technology for skin analysis and personalized skincare",
      image: "/images/beauty-tech/skincare-innovation.jpg",
      features: ["Skin Analysis", "Treatment Tracking", "Product Recommendations", "Progress Monitoring"]
    },
    {
      title: "Fashion Technology",
      description: "Digital fashion and style technology for the modern consumer",
      image: "/images/beauty-tech/fashion-tech.jpg",
      features: ["Virtual Styling", "Outfit Coordination", "Trend Analysis", "Personal Shopping"]
    },
    {
      title: "Beauty Commerce",
      description: "Next-generation e-commerce experiences for beauty products",
      image: "/images/beauty-tech/beauty-commerce.jpg",
      features: ["Virtual Shopping", "Product Discovery", "Social Commerce", "Personalized Stores"]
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
                <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2">
                  Beauty Meets Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  The Future of Beauty is Here
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Discover how cutting-edge technology is transforming the beauty industry. 
                  From AI-powered analysis to virtual try-on experiences, beauty has never been more personalized.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Explore Beauty Tech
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

        {/* Tech Innovations Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-nova-dark/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Technology Innovations
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Revolutionary technologies that are reshaping the beauty landscape
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {techInnovations.map((innovation, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-6">
                      <div className={`w-16 h-16 rounded-full bg-white/10 flex items-center justify-center ${innovation.color} flex-shrink-0`}>
                        <innovation.icon className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-oxanium font-bold text-white mb-3">
                          {innovation.title}
                        </h3>
                        <p className="text-nova-gray-light font-montserrat mb-4 leading-relaxed">
                          {innovation.description}
                        </p>
                        <div className="space-y-2">
                          {innovation.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                              <span className="text-white/80 font-montserrat text-sm">
                                {feature}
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

        {/* Beauty Tech Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Beauty Technology Applications
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Real-world applications of technology in the beauty industry
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {beautyTech.map((tech, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img 
                      src={tech.image} 
                      alt={tech.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-oxanium font-bold text-white mb-2">
                        {tech.title}
                      </h3>
                      <p className="text-white/90 font-montserrat text-sm">
                        {tech.description}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {tech.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="bg-white/10 text-white border-white/20">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white">
                        Explore Technology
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
            <div className="bg-gradient-to-r from-pink-600/20 to-purple-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                Ready to Experience Beauty Technology?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Join the revolution where beauty meets technology and discover the future of personal beauty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    Learn More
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
