"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

export default function FaceShopPage() {
  const shopFeatures = [
    {
      icon: ShoppingBag,
      title: "Smart Shopping",
      description: "AI-powered shopping recommendations based on your facial analysis",
      features: ["Personalized Products", "Smart Recommendations", "Price Comparison", "Quality Assessment"],
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Virtual Try-On Shopping",
      description: "Try products virtually before purchasing with AR technology",
      features: ["Virtual Try-On", "Real-Time Preview", "Product Testing", "Purchase Confidence"],
      color: "text-purple-400"
    },
    {
      icon: Star,
      title: "Product Reviews",
      description: "Access to detailed product reviews and ratings",
      features: ["User Reviews", "Expert Ratings", "Product Comparisons", "Quality Insights"],
      color: "text-yellow-400"
    },
    {
      icon: Heart,
      title: "Wishlist & Favorites",
      description: "Save your favorite products and create personalized wishlists",
      features: ["Wishlist Management", "Favorite Products", "Shopping Lists", "Price Alerts"],
      color: "text-pink-400"
    }
  ];

  const productCategories = [
    {
      title: "Makeup Products",
      description: "High-quality makeup products for all skin types and tones",
      image: "/images/tech/makeup-products.jpg",
      features: ["Foundation", "Lipstick", "Eyeshadow", "Mascara"]
    },
    {
      title: "Skincare Products",
      description: "Premium skincare products for healthy, glowing skin",
      image: "/images/tech/skincare-products.jpg",
      features: ["Moisturizers", "Serums", "Cleansers", "Sunscreen"]
    },
    {
      title: "Hair Care Products",
      description: "Professional hair care products for all hair types",
      image: "/images/tech/haircare-products.jpg",
      features: ["Shampoo", "Conditioner", "Styling Products", "Hair Treatments"]
    },
    {
      title: "Beauty Accessories",
      description: "Essential beauty accessories and tools for your routine",
      image: "/images/tech/beauty-accessories.jpg",
      features: ["Brushes", "Mirrors", "Storage", "Tools"]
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
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2">
                  Face Shop Technology
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-oxanium font-bold text-white leading-tight">
                  Smart Beauty Shopping
                </h1>
                <p className="text-xl sm:text-2xl text-nova-gray-light font-montserrat max-w-4xl mx-auto leading-relaxed">
                  Discover and shop for beauty products tailored to your unique features. 
                  Our AI technology analyzes your face to recommend the perfect products for your needs.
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
                Shopping Features
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Advanced AI technology for personalized beauty shopping
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {shopFeatures.map((feature, index) => (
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
                Product Categories
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat max-w-3xl mx-auto">
                Explore our curated selection of beauty products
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
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                        Shop This Category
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
                Ready to Start Smart Shopping?
              </h2>
              <p className="text-xl text-nova-gray-light font-montserrat mb-8 leading-relaxed">
                Discover personalized beauty products that are perfect for your unique features.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/gate/ai-tech/shop">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
                    Back to Shop Hub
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