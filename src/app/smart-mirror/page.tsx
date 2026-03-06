"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Camera, 
  Sparkles, 
  Smartphone, 
  Monitor, 
  Zap, 
  Users, 
  Shield, 
  BarChart3,
  ArrowRight,
  Play,
  Download,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function SmartMirrorPage() {
  const features = [
    {
      icon: Camera,
      title: "Real-Time Camera Integration",
      description: "High-definition camera system with instant face detection and tracking for seamless virtual try-on experiences",
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "AI-Powered Analysis",
      description: "Advanced AI algorithms for skin tone detection, facial feature analysis, and personalized recommendations",
      color: "text-purple-400"
    },
    {
      icon: Smartphone,
      title: "Mobile App Control",
      description: "Control the smart mirror remotely through our mobile app, manage products, and customize settings",
      color: "text-green-400"
    },
    {
      icon: Monitor,
      title: "Large Display Interface",
      description: "Crystal-clear 4K display with touch interface for intuitive navigation and product selection",
      color: "text-orange-400"
    },
    {
      icon: Zap,
      title: "Instant Processing",
      description: "Lightning-fast processing for real-time virtual try-on with minimal latency and smooth performance",
      color: "text-yellow-400"
    },
    {
      icon: Users,
      title: "Multi-User Support",
      description: "Support for multiple users with individual profiles, preferences, and personalized experiences",
      color: "text-pink-400"
    },
    {
      icon: Shield,
      title: "Privacy Protection",
      description: "Local processing ensures your data stays secure with no cloud storage of personal images",
      color: "text-red-400"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Comprehensive analytics on user interactions, popular products, and conversion metrics",
      color: "text-cyan-400"
    }
  ];

  const benefits = [
    {
      title: "Enhanced Customer Experience",
      description: "Provide customers with an immersive, interactive shopping experience that increases engagement and satisfaction",
      icon: "✨"
    },
    {
      title: "Increased Sales Conversion",
      description: "Studies show virtual try-on increases conversion rates by up to 40% and reduces return rates by 25%",
      icon: "📈"
    },
    {
      title: "Brand Differentiation",
      description: "Stand out from competitors with cutting-edge technology that showcases your brand's innovation",
      icon: "🏆"
    },
    {
      title: "Data-Driven Insights",
      description: "Gain valuable insights into customer preferences and behavior to optimize your product offerings",
      icon: "📊"
    }
  ];

  const specifications = [
    { label: "Display Size", value: "32-inch 4K Touch Display" },
    { label: "Camera Resolution", value: "4K Ultra HD with AI Enhancement" },
    { label: "Processing Power", value: "High-Performance AI Processor" },
    { label: "Connectivity", value: "WiFi 6, Bluetooth 5.0, USB-C" },
    { label: "Operating System", value: "Custom Android-based OS" },
    { label: "Storage", value: "256GB SSD + Cloud Sync" },
    { label: "Power Consumption", value: "Energy Efficient, <100W" },
    { label: "Dimensions", value: "28\" x 18\" x 2.5\"" }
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
                  Smart Mirror Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  The Future of Beauty Retail
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Transform your store with our AI-powered smart mirror that delivers personalized virtual try-on experiences and drives sales conversion.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                    Request Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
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
                Advanced Smart Mirror Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Cutting-edge technology designed to revolutionize the beauty retail experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={`mx-auto w-16 h-16 rounded-full bg-white/10 flex items-center justify-center ${feature.color}`}>
                      <feature.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-oxanium font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-nova-gray-light font-montserrat text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Why Choose Our Smart Mirror?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Proven results and measurable impact on your business
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-4xl">{benefit.icon}</div>
                  <div>
                    <h3 className="text-xl font-oxanium font-bold text-white mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-nova-gray-light font-montserrat leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specifications Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-nova-dark/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Technical Specifications
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                High-performance hardware designed for professional retail environments
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-oxanium font-bold text-white mb-6">
                  Hardware Specifications
                </h3>
                {specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-nova-gray-light font-montserrat">
                      {spec.label}
                    </span>
                    <span className="text-white font-montserrat font-semibold">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-oxanium font-bold text-white mb-6">
                  Software Features
                </h3>
                <div className="space-y-4">
                  {[
                    "Real-time AI face detection",
                    "Multi-product virtual try-on",
                    "Skin tone analysis",
                    "Product recommendation engine",
                    "Customer analytics dashboard",
                    "Inventory management integration",
                    "Social sharing capabilities",
                    "Multi-language support"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                      <span className="text-nova-gray-light font-montserrat">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                Ready to Transform Your Store?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Join leading beauty brands who are already using our smart mirror technology to increase sales and enhance customer experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    View Pricing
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
