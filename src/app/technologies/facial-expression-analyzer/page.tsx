"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Smile, 
  Frown, 
  Meh, 
  Heart, 
  Brain, 
  Eye,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function FacialExpressionAnalyzerPage() {
  const analyzerFeatures = [
    {
      icon: Smile,
      title: "Expression Recognition",
      description: "AI detects and analyzes facial expressions with high accuracy",
      features: ["Real-Time Detection", "Emotion Mapping", "Expression Classification", "Micro-Expression Analysis"],
      color: "text-green-400"
    },
    {
      icon: Brain,
      title: "Emotion Analysis",
      description: "Deep analysis of emotional states and psychological patterns",
      features: ["Emotion Detection", "Mood Analysis", "Psychological Insights", "Behavioral Patterns"],
      color: "text-blue-400"
    },
    {
      icon: Eye,
      title: "Micro-Expression Detection",
      description: "Detect subtle facial movements that reveal true emotions",
      features: ["Subtle Movements", "Authenticity Detection", "Truth Analysis", "Hidden Emotions"],
      color: "text-purple-400"
    },
    {
      icon: Heart,
      title: "Communication Insights",
      description: "Understand how your expressions affect communication",
      features: ["Communication Style", "Social Cues", "Relationship Dynamics", "Interaction Analysis"],
      color: "text-pink-400"
    }
  ];

  const expressionTypes = [
    {
      title: "Happiness",
      description: "Joyful expressions that convey positive emotions and satisfaction",
      image: "/images/tech/happiness-expression.jpg",
      features: ["Genuine Smiles", "Joy Indicators", "Positive Energy", "Satisfaction Signs"]
    },
    {
      title: "Sadness",
      description: "Expressions that reflect sadness, grief, or emotional pain",
      image: "/images/tech/sadness-expression.jpg",
      features: ["Emotional Pain", "Grief Indicators", "Melancholy Signs", "Comfort Needs"]
    },
    {
      title: "Anger",
      description: "Expressions that show frustration, irritation, or rage",
      image: "/images/tech/anger-expression.jpg",
      features: ["Frustration Signs", "Irritation Indicators", "Rage Expressions", "Conflict Signals"]
    },
    {
      title: "Surprise",
      description: "Expressions that indicate astonishment, shock, or unexpected events",
      image: "/images/tech/surprise-expression.jpg",
      features: ["Astonishment", "Shock Indicators", "Unexpected Events", "Alertness Signs"]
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
                <Badge className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2">
                  Facial Expression Analyzer Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Decode Facial Expressions
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Understand emotions and expressions with our advanced AI technology. 
                  Analyze facial expressions, detect micro-emotions, and gain insights into communication patterns.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  Analyze Expressions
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
                Advanced AI technology for comprehensive expression analysis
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

        {/* Expression Types Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Expression Types
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Understanding different facial expressions and emotions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {expressionTypes.map((type, index) => (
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
                      <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white">
                        Learn More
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
            <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                Ready to Analyze Facial Expressions?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Gain insights into emotions and communication through advanced expression analysis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  Analyze Expressions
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
