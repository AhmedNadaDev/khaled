"use client";
import BackgroundLayout from "@/components/container/background-layout";
import { Footer } from "@/components/templates/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Brain,
  CheckCircle,
  Heart,
  Play,
  TrendingUp,
  Users
} from "lucide-react";
import Link from "next/link";

interface CompatibilityFinderPageClientProps {
  dict: any;
  locale: string;
}

export default function CompatibilityFinderPageClient({ dict, locale }: CompatibilityFinderPageClientProps) {
  const t = dict?.compatibilityFinder ?? {};
  const tt = (path: any, fallback: string) => path ?? fallback;

  const isRTL = locale === "ar";

  const finderFeatures = [
    {
      icon: Heart,
      title: tt(t.features?.items?.[0]?.title, "Relationship Compatibility"),
      description: tt(t.features?.items?.[0]?.description, "AI analyzes facial features to predict relationship compatibility"),
      features: t.features?.items?.[0]?.features || ["Personality Matching", "Emotional Compatibility", "Communication Style", "Relationship Dynamics"],
      color: "text-pink-400"
    },
    {
      icon: Brain,
      title: tt(t.features?.items?.[1]?.title, "Personality Analysis"),
      description: tt(t.features?.items?.[1]?.description, "Deep analysis of personality traits through facial expressions"),
      features: t.features?.items?.[1]?.features || ["Trait Detection", "Character Assessment", "Behavioral Patterns", "Psychological Profile"],
      color: "text-purple-400"
    },
    {
      icon: Users,
      title: tt(t.features?.items?.[2]?.title, "Social Compatibility"),
      description: tt(t.features?.items?.[2]?.description, "Find compatible friends and social connections"),
      features: t.features?.items?.[2]?.features || ["Social Matching", "Friendship Potential", "Group Dynamics", "Network Building"],
      color: "text-blue-400"
    },
    {
      icon: TrendingUp,
      title: tt(t.features?.items?.[3]?.title, "Professional Compatibility"),
      description: tt(t.features?.items?.[3]?.description, "Discover work and business partnership compatibility"),
      features: t.features?.items?.[3]?.features || ["Team Compatibility", "Work Style Matching", "Leadership Analysis", "Collaboration Potential"],
      color: "text-green-400"
    }
  ];

  const compatibilityTypes = [
    {
      title: tt(t.compatibilityTypes?.types?.[0]?.title, "Romantic Compatibility"),
      description: tt(t.compatibilityTypes?.types?.[0]?.description, "Find your perfect romantic partner through AI-powered matching"),
      image: "/images/tech/romantic-compatibility.jpg",
      features: t.compatibilityTypes?.types?.[0]?.features || ["Love Matching", "Chemistry Analysis", "Emotional Connection", "Long-term Potential"]
    },
    {
      title: tt(t.compatibilityTypes?.types?.[1]?.title, "Friendship Compatibility"),
      description: tt(t.compatibilityTypes?.types?.[1]?.description, "Discover compatible friends who share your interests and values"),
      image: "/images/tech/friendship-compatibility.jpg",
      features: t.compatibilityTypes?.types?.[1]?.features || ["Friendship Potential", "Shared Interests", "Social Harmony", "Mutual Understanding"]
    },
    {
      title: tt(t.compatibilityTypes?.types?.[2]?.title, "Professional Compatibility"),
      description: tt(t.compatibilityTypes?.types?.[2]?.description, "Find compatible business partners and team members"),
      image: "/images/tech/professional-compatibility.jpg",
      features: t.compatibilityTypes?.types?.[2]?.features || ["Work Style Match", "Team Dynamics", "Leadership Style", "Business Chemistry"]
    },
    {
      title: tt(t.compatibilityTypes?.types?.[3]?.title, "Family Compatibility"),
      description: tt(t.compatibilityTypes?.types?.[3]?.description, "Understand family dynamics and improve relationships"),
      image: "/images/tech/family-compatibility.jpg",
      features: t.compatibilityTypes?.types?.[3]?.features || ["Family Harmony", "Generational Match", "Communication Style", "Conflict Resolution"]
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
                <Badge className="bg-gradient-to-r from-pink-500 to-blue-600 text-white px-4 py-2">
                  {tt(t.hero?.badge, "Compatibility Finder Technology")}
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  {tt(t.hero?.title, "Find Your Perfect Match")}
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  {tt(t.hero?.description, "Discover compatible relationships through advanced facial analysis. Our AI technology analyzes personality traits and emotional patterns to find your perfect matches.")}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  {tt(t.hero?.findMatches, "Find My Matches")}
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
                {tt(t.features?.title, "Finder Features")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.features?.subtitle, "Advanced AI technology for comprehensive compatibility analysis")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {finderFeatures.map((feature, index) => (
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

        {/* Compatibility Types Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                {tt(t.compatibilityTypes?.title, "Compatibility Types")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                {tt(t.compatibilityTypes?.subtitle, "Different types of compatibility analysis available")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {compatibilityTypes.map((type, index) => (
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
                      <Button className="w-full bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white">
                        {tt(t.compatibilityTypes?.exploreCompatibility, "Explore Compatibility")}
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
            <div className="bg-gradient-to-r from-pink-600/20 to-blue-600/20 rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl sm:text-4xl font-oxanium font-bold text-white mb-6">
                {tt(t.cta?.title, "Ready to Find Your Perfect Match?")}
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                {tt(t.cta?.description, "Discover compatible relationships through advanced AI analysis.")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white px-8 py-4 text-lg">
                  {tt(t.cta?.findMatches, "Find My Matches")}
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

        <Footer dict={dict} locale={locale} />
      </div>
    </BackgroundLayout>
  );
}
