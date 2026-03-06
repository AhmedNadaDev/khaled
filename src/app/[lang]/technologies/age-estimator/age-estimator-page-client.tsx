"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Calendar, 
  TrendingUp, 
  Heart, 
  Shield, 
  Star,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

interface AgeEstimatorPageClientProps {
  dict: any;
  locale: string;
}

export default function AgeEstimatorPageClient({ dict, locale }: AgeEstimatorPageClientProps) {
  const t = dict?.ageEstimator ?? {};
  const tt = (path: any, fallback: string) => path ?? fallback;

  const isRTL = locale === "ar";

  const estimatorFeatures = [
    {
      icon: Clock,
      title: tt(t.features?.items?.[0]?.title, "Age Prediction"),
      description: tt(t.features?.items?.[0]?.description, "AI analyzes facial features to estimate your biological age accurately"),
      features: t.features?.items?.[0]?.features || ["Precise Analysis", "Biological Age", "Facial Maturity", "Age Range Detection"],
      color: "text-blue-400"
    },
    {
      icon: Calendar,
      title: tt(t.features?.items?.[1]?.title, "Age Progression Tracking"),
      description: tt(t.features?.items?.[1]?.description, "Track how your appearance changes over time"),
      features: t.features?.items?.[1]?.features || ["Progress Tracking", "Age Timeline", "Visual Changes", "Historical Comparison"],
      color: "text-green-400"
    },
    {
      icon: TrendingUp,
      title: tt(t.features?.items?.[2]?.title, "Aging Analysis"),
      description: tt(t.features?.items?.[2]?.description, "Understand the factors affecting your aging process"),
      features: t.features?.items?.[2]?.features || ["Aging Factors", "Lifestyle Impact", "Environmental Effects", "Health Indicators"],
      color: "text-purple-400"
    },
    {
      icon: Heart,
      title: tt(t.features?.items?.[3]?.title, "Anti-Aging Recommendations"),
      description: tt(t.features?.items?.[3]?.description, "Get personalized advice to maintain youthful appearance"),
      features: t.features?.items?.[3]?.features || ["Skincare Tips", "Lifestyle Advice", "Product Recommendations", "Prevention Strategies"],
      color: "text-pink-400"
    }
  ];

  const ageCategories = [
    {
      title: tt(t.ageCategories?.categories?.[0]?.title, "Young Adult (18-30)"),
      description: tt(t.ageCategories?.categories?.[0]?.description, "Fresh, youthful features with natural glow and elasticity"),
      image: "/images/tech/young-adult.jpg",
      features: t.ageCategories?.categories?.[0]?.features || ["Natural Glow", "Firm Skin", "Clear Complexion", "Vibrant Appearance"]
    },
    {
      title: tt(t.ageCategories?.categories?.[1]?.title, "Adult (30-45)"),
      description: tt(t.ageCategories?.categories?.[1]?.description, "Mature features with refined beauty and character"),
      image: "/images/tech/adult.jpg",
      features: t.ageCategories?.categories?.[1]?.features || ["Refined Features", "Character Lines", "Mature Beauty", "Professional Look"]
    },
    {
      title: tt(t.ageCategories?.categories?.[2]?.title, "Mature Adult (45-60)"),
      description: tt(t.ageCategories?.categories?.[2]?.description, "Distinguished appearance with wisdom and elegance"),
      image: "/images/tech/mature-adult.jpg",
      features: t.ageCategories?.categories?.[2]?.features || ["Distinguished Look", "Elegant Features", "Wise Expression", "Sophisticated Style"]
    },
    {
      title: tt(t.ageCategories?.categories?.[3]?.title, "Senior (60+)"),
      description: tt(t.ageCategories?.categories?.[3]?.description, "Graceful aging with timeless beauty and experience"),
      image: "/images/tech/senior.jpg",
      features: t.ageCategories?.categories?.[3]?.features || ["Graceful Aging", "Timeless Beauty", "Life Experience", "Natural Wisdom"]
    }
  ];

  return (
    <BackgroundLayout>
      <div className="min-h-screen bg-nova-dark text-nova-text-light" dir={isRTL ? "rtl" : "ltr"}>
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-blue-500 to-green-600 text-white px-4 py-2">
                  {tt(t.hero?.badge, "Age Estimator Technology")}
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  {tt(t.hero?.title, "Discover Your True Age")}
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  {tt(t.hero?.description, "Understand your biological age and aging process with our advanced AI technology. Get personalized recommendations to maintain your youthful appearance and track changes over time.")}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-4 text-lg">
                  {tt(t.hero?.estimateAge, "Estimate My Age")}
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
                {tt(t.features?.title, "Estimator Features")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.features?.subtitle, "Advanced AI technology for accurate age estimation and analysis")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {estimatorFeatures.map((feature, index) => (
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

        {/* Age Categories Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                {tt(t.ageCategories?.title, "Age Categories")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.ageCategories?.subtitle, "Understanding different age groups and their characteristics")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ageCategories.map((category, index) => (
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
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white">
                        {tt(t.ageCategories?.learnMore, "Learn More")}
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
            <div className="bg-gradient-to-r from-blue-600/20 to-green-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                {tt(t.cta?.title, "Ready to Discover Your Age?")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                {tt(t.cta?.description, "Get accurate age estimation and personalized anti-aging recommendations.")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-4 text-lg">
                  {tt(t.cta?.estimateAge, "Estimate My Age")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href={`/${locale}/technologies`}>
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    {tt(t.cta?.backToTechnologies, "Back to Technologies")}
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
