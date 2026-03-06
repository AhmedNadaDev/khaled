"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { defaultTechLaunchDict } from "@/utils/default-dict";
import { 
  ShoppingBag, 
  Sparkles, 
  Camera, 
  Heart, 
  Star, 
  ShoppingCart,
  ArrowRight,
  Play,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function DemoStorePage() {
  const storeFeatures = [
    {
      icon: ShoppingBag,
      title: "Virtual Shopping Experience",
      description: "Experience shopping with our AI-powered virtual try-on technology",
      features: ["AR Try-On", "Virtual Fitting", "Real-Time Preview", "Interactive Shopping"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Personalized Recommendations",
      description: "Get AI-powered product recommendations based on your preferences",
      features: ["Smart Suggestions", "Style Matching", "Size Recommendations", "Trend Analysis"],
      color: "text-purple-400"
    },
    {
      icon: Camera,
      title: "Photo-Enhanced Shopping",
      description: "Upload photos to see how products look on you",
      features: ["Photo Upload", "Virtual Try-On", "Style Testing", "Comparison View"],
      color: "text-green-400"
    },
    {
      icon: Heart,
      title: "Wishlist & Favorites",
      description: "Save your favorite items and create personalized collections",
      features: ["Wishlist Management", "Favorite Products", "Collection Creation", "Price Alerts"],
      color: "text-pink-400"
    }
  ];

  const productCategories = [
    {
      title: "Beauty Products",
      description: "High-quality makeup, skincare, and beauty accessories",
      image: "/images/demo-store/beauty-products.jpg",
      features: ["Makeup", "Skincare", "Tools", "Accessories"],
      link: "/gate/ai-tech/face"
    },
    {
      title: "Fashion Items",
      description: "Trendy clothing and accessories for all occasions",
      image: "/images/demo-store/fashion-items.jpg",
      features: ["Clothing", "Shoes", "Bags", "Jewelry"],
      link: "/hub/mix-and-match"
    },
    {
      title: "Home Decor",
      description: "Beautiful home decoration and interior design items",
      image: "/images/demo-store/home-decor.jpg",
      features: ["Furniture", "Decor", "Lighting", "Accessories"],
      link: "/gate/ar-home"
    },
    {
      title: "Technology Gadgets",
      description: "Latest tech gadgets and smart home devices",
      image: "/images/demo-store/tech-gadgets.jpg",
      features: ["Smart Devices", "Gadgets", "Accessories", "Innovation"],
      link: "/tech"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fashion Enthusiast",
      content: "The virtual try-on feature is amazing! I can see exactly how clothes look before buying.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Tech Lover",
      content: "AI recommendations are spot on. Found products I never knew I needed!",
      rating: 5
    },
    {
      name: "Emily Davis",
      role: "Beauty Blogger",
      content: "The beauty product testing feature helps me make perfect choices every time.",
      rating: 5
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
                  Demo Store
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Experience the Future of Shopping
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Explore our AI-powered demo store with virtual try-on technology, 
                  personalized recommendations, and interactive shopping experiences.
                      </p>
                    </div>
                    
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Start Shopping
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
                Store Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Advanced AI technology for the ultimate shopping experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {storeFeatures.map((feature, index) => (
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

        {/* Product Categories Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                Shop by Category
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Explore our curated product categories
                          </p>
                        </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {productCategories.map((category, index) => (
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
                      <Link href={category.link}>
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                          Shop This Category
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-nova-dark/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-oxanium font-bold text-white">
                What Our Customers Say
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Real experiences from our satisfied customers
                    </p>
                  </div>
                  
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-nova-dark border-white/10 hover:border-white/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-nova-gray-light font-montserrat italic leading-relaxed">
                        "{testimonial.content}"
                      </p>
                      <div>
                        <p className="text-white font-oxanium font-bold">{testimonial.name}</p>
                        <p className="text-nova-gray-light font-montserrat text-sm">{testimonial.role}</p>
                      </div>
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
                Ready to Experience the Future of Shopping?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Start exploring our AI-powered demo store and discover your perfect products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/pricing">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    View Pricing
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