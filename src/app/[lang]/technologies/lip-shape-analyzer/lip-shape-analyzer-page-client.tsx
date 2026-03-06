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
  Palette, 
  Star, 
  Eye,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

interface LipShapeAnalyzerPageClientProps {
  dict: any;
  locale: string;
}

export default function LipShapeAnalyzerPageClient({ dict, locale }: LipShapeAnalyzerPageClientProps) {
  const t = dict?.lipShapeAnalyzer ?? {};
  const tt = (path: any, fallback: string) => path ?? fallback;

  const isRTL = locale === "ar";

  const analyzerFeatures = [
    {
      icon: Heart,
      title: tt(t.features?.items?.[0]?.title, "Lip Shape Detection"),
      description: tt(t.features?.items?.[0]?.description, "AI analyzes your lip shape and proportions with precision"),
      features: t.features?.items?.[0]?.features || ["Shape Classification", "Proportion Analysis", "Symmetry Check", "Feature Mapping"],
      color: "text-pink-400"
    },
    {
      icon: Palette,
      title: tt(t.features?.items?.[1]?.title, "Lipstick Recommendations"),
      description: tt(t.features?.items?.[1]?.description, "Get personalized lipstick colors and finishes for your lip shape"),
      features: t.features?.items?.[1]?.features || ["Color Matching", "Finish Recommendations", "Style Suggestions", "Trend Analysis"],
      color: "text-red-400"
    },
    {
      icon: Sparkles,
      title: tt(t.features?.items?.[2]?.title, "Virtual Lip Makeup"),
      description: tt(t.features?.items?.[2]?.description, "Try different lipstick colors and effects virtually"),
      features: t.features?.items?.[2]?.features || ["Virtual Try-On", "Color Simulation", "Effect Testing", "Photo Capture"],
      color: "text-purple-400"
    },
    {
      icon: Star,
      title: tt(t.features?.items?.[3]?.title, "Enhancement Tips"),
      description: tt(t.features?.items?.[3]?.description, "Learn techniques to enhance and perfect your lip shape"),
      features: t.features?.items?.[3]?.features || ["Application Tips", "Contouring Guide", "Plumping Techniques", "Maintenance Advice"],
      color: "text-yellow-400"
    }
  ];

  const lipShapes = [
    {
      title: tt(t.lipShapes?.shapes?.[0]?.title, "Full Lips"),
      description: tt(t.lipShapes?.shapes?.[0]?.description, "Naturally full and voluptuous lips with good definition"),
      image: "/images/tech/full-lips.jpg",
      features: t.lipShapes?.shapes?.[0]?.features || ["Voluptuous", "Well-Defined", "Balanced", "Naturally Full"]
    },
    {
      title: tt(t.lipShapes?.shapes?.[1]?.title, "Thin Lips"),
      description: tt(t.lipShapes?.shapes?.[1]?.description, "Delicate and refined lips with subtle definition"),
      image: "/images/tech/thin-lips.jpg",
      features: t.lipShapes?.shapes?.[1]?.features || ["Delicate", "Refined", "Subtle", "Elegant"]
    },
    {
      title: tt(t.lipShapes?.shapes?.[2]?.title, "Heart-Shaped Lips"),
      description: tt(t.lipShapes?.shapes?.[2]?.description, "Lips that are fuller on top and taper toward the bottom"),
      image: "/images/tech/heart-lips.jpg",
      features: t.lipShapes?.shapes?.[2]?.features || ["Fuller Top", "Tapered Bottom", "Heart Shape", "Romantic"]
    },
    {
      title: tt(t.lipShapes?.shapes?.[3]?.title, "Bow Lips"),
      description: tt(t.lipShapes?.shapes?.[3]?.description, "Lips with a distinctive cupid's bow and defined peaks"),
      image: "/images/tech/bow-lips.jpg",
      features: t.lipShapes?.shapes?.[3]?.features || ["Cupid's Bow", "Defined Peaks", "Classic", "Sophisticated"]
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
                <Badge className="bg-gradient-to-r from-pink-500 to-red-600 text-white px-4 py-2">
                  {tt(t.hero?.badge, "Lip Shape Analyzer Technology")}
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  {tt(t.hero?.title, "Perfect Your Lip Shape")}
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  {tt(t.hero?.description, "Discover your unique lip shape and get personalized makeup recommendations. Our AI technology analyzes your lips to suggest the perfect colors and techniques.")}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white px-8 py-4 text-lg">
                  {tt(t.hero?.analyzeLips, "Analyze My Lips")}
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
                {tt(t.features?.subtitle, "Advanced AI technology for comprehensive lip shape analysis")}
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

        {/* Lip Shapes Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                {tt(t.lipShapes?.title, "Lip Shapes")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.lipShapes?.subtitle, "Understanding different lip shapes and their characteristics")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {lipShapes.map((shape, index) => (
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
                      <Button className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white">
                        {tt(t.lipShapes?.learnMore, "Learn More")}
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
            <div className="bg-gradient-to-r from-pink-600/20 to-red-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                {tt(t.cta?.title, "Ready to Perfect Your Lip Shape?")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                {tt(t.cta?.description, "Get personalized lipstick recommendations and enhancement tips for your unique lip shape.")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white px-8 py-4 text-lg">
                  {tt(t.cta?.analyzeLips, "Analyze My Lips")}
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
