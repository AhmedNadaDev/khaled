"use client";
import BackgroundLayout from "@/components/container/background-layout";
import { Footer } from "@/components/templates/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    ArrowRight,
    CheckCircle,
    Circle,
    Diamond,
    Heart,
    Play,
    Star
} from "lucide-react";
import Link from "next/link";

interface FaceShapeAnalyzerPageClientProps {
  dict: any;
  locale: string;
}

export default function FaceShapeAnalyzerPageClient({ dict, locale }: FaceShapeAnalyzerPageClientProps) {
  const t = dict?.faceShapeAnalyzer ?? {};
  const tt = (path: any, fallback: string) => path ?? fallback;

  const isRTL = locale === "ar";

  const analyzerFeatures = [
    {
      icon: Circle,
      title: tt(t.features?.items?.[0]?.title, "Face Shape Detection"),
      description: tt(t.features?.items?.[0]?.description, "AI analyzes your facial structure to determine your exact face shape"),
      features: t.features?.items?.[0]?.features || ["Precision Analysis", "Shape Classification", "Feature Mapping", "Proportion Assessment"],
      color: "text-blue-400"
    },
    {
      icon: Heart,
      title: tt(t.features?.items?.[1]?.title, "Style Recommendations"),
      description: tt(t.features?.items?.[1]?.description, "Get personalized style recommendations based on your face shape"),
      features: t.features?.items?.[1]?.features || ["Hairstyle Suggestions", "Makeup Tips", "Accessories Advice", "Styling Guide"],
      color: "text-pink-400"
    },
    {
      icon: Star,
      title: tt(t.features?.items?.[2]?.title, "Visual Comparison"),
      description: tt(t.features?.items?.[2]?.description, "Compare your face shape with celebrity matches and style icons"),
      features: t.features?.items?.[2]?.features || ["Celebrity Matches", "Style Inspiration", "Look References", "Trend Analysis"],
      color: "text-yellow-400"
    },
    {
      icon: Diamond,
      title: tt(t.features?.items?.[3]?.title, "Detailed Analysis"),
      description: tt(t.features?.items?.[3]?.description, "Comprehensive breakdown of your facial features and proportions"),
      features: t.features?.items?.[3]?.features || ["Feature Analysis", "Symmetry Check", "Proportion Guide", "Enhancement Tips"],
      color: "text-purple-400"
    }
  ];

  const faceShapes = [
    {
      title: tt(t.faceShapes?.shapes?.[0]?.title, "Oval Face"),
      description: tt(t.faceShapes?.shapes?.[0]?.description, "Balanced proportions with gentle curves and well-proportioned features"),
      image: "/images/tech/oval-face.jpg",
      features: t.faceShapes?.shapes?.[0]?.features || ["Balanced Proportions", "Gentle Curves", "Versatile Styling", "Natural Harmony"]
    },
    {
      title: tt(t.faceShapes?.shapes?.[1]?.title, "Round Face"),
      description: tt(t.faceShapes?.shapes?.[1]?.description, "Soft, circular shape with full cheeks and rounded jawline"),
      image: "/images/tech/round-face.jpg",
      features: t.faceShapes?.shapes?.[1]?.features || ["Soft Features", "Full Cheeks", "Youthful Look", "Gentle Contours"]
    },
    {
      title: tt(t.faceShapes?.shapes?.[2]?.title, "Square Face"),
      description: tt(t.faceShapes?.shapes?.[2]?.description, "Strong, angular features with defined jawline and broad forehead"),
      image: "/images/tech/square-face.jpg",
      features: t.faceShapes?.shapes?.[2]?.features || ["Strong Jawline", "Angular Features", "Bold Structure", "Defined Contours"]
    },
    {
      title: tt(t.faceShapes?.shapes?.[3]?.title, "Heart Face"),
      description: tt(t.faceShapes?.shapes?.[3]?.description, "Wider forehead tapering to a narrower chin with delicate features"),
      image: "/images/tech/heart-face.jpg",
      features: t.faceShapes?.shapes?.[3]?.features || ["Wide Forehead", "Narrow Chin", "Delicate Features", "Romantic Shape"]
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
                  {tt(t.hero?.badge, "Face Shape Analyzer Technology")}
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  {tt(t.hero?.title, "Discover Your Face Shape")}
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  {tt(t.hero?.description, "Understand your unique facial structure with our advanced AI technology. Get personalized style recommendations and learn what works best for your face shape.")}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  {tt(t.hero?.analyzeFaceShape, "Analyze My Face Shape")}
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
                {tt(t.features?.subtitle, "Advanced AI technology for accurate face shape analysis")}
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

        {/* Face Shapes Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                {tt(t.faceShapes?.title, "Face Shapes")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.faceShapes?.subtitle, "Understanding different face shapes and their characteristics")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {faceShapes.map((shape, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300 group">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img 
                      src={shape.image} 
                      alt={shape.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-oxanium font-bold text-white mb-2">
                        {shape.title}
                      </h3>
                      <p className="text-white/90 font-montserrat text-sm">
                        {shape.description}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {shape.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="bg-white/10 text-white border-white/20">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                        {tt(t.faceShapes?.learnMore, "Learn More")}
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
                {tt(t.cta?.title, "Ready to Discover Your Face Shape?")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                {tt(t.cta?.description, "Get personalized style recommendations based on your unique facial structure.")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  {tt(t.cta?.analyzeFaceShape, "Analyze My Face Shape")}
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
