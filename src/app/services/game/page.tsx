"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight,
  Play,
  CheckCircle,
  Code,
  Zap,
  Layers,
  TrendingUp,
  Globe,
  Smartphone,
  Eye,
  Target,
  Palette,
  Wrench,
  Rocket,
  Shield
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function GameDevelopmentPage() {
  const features = [
    {
      number: "01",
      title: "Custom Architecture",
      description: "Built around your specific business workflows and technology stack.",
      icon: Code,
      color: "text-blue-400"
    },
    {
      number: "02", 
      title: "High Performance",
      description: "Built to deliver speed, reliability, and scalability, so your applications perform flawlessly.",
      icon: Zap,
      color: "text-green-400"
    },
    {
      number: "03",
      title: "API-First Approach", 
      description: "Seamlessly connect with mobile apps, web platforms, and third-party services.",
      icon: Layers,
      color: "text-purple-400"
    },
    {
      number: "04",
      title: "Future-Ready Scalability",
      description: "Handle growth without worrying about downtime or slow performance.",
      icon: TrendingUp,
      color: "text-pink-400"
    }
  ];

  const applicationSolutions = [
    {
      title: "Web Apps",
      icon: Globe,
      color: "text-red-400",
      description: "Modern web applications with cutting-edge technology"
    },
    {
      title: "Mobile Games",
      icon: Smartphone,
      color: "text-pink-400",
      description: "Engaging mobile gaming experiences"
    },
    {
      title: "AR & VR",
      icon: Eye,
      color: "text-blue-400", 
      description: "Immersive augmented and virtual reality solutions"
    }
  ];

  const developmentSteps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "Define goals, features, and target audience.",
      icon: Target
    },
    {
      number: "02", 
      title: "Design & Prototyping",
      description: "Craft an interactive blueprint of the application.",
      icon: Palette
    },
    {
      number: "03",
      title: "Development", 
      description: "Build with best-in-class frameworks and coding standards.",
      icon: Code
    },
    {
      number: "04",
      title: "Testing & Quality Assurance",
      description: "Ensure smooth functionality and bug-free performance.",
      icon: Wrench
    },
    {
      number: "05",
      title: "Deployment",
      description: "Launch on app stores, marketplaces, or internal systems.",
      icon: Rocket
    },
    {
      number: "06",
      title: "Support & Enhancement", 
      description: "Keep your app secure, updated, and competitive.",
      icon: Shield
    }
  ];

  return (
    <BackgroundLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white">

        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Immersive, Engaging, and Market Ready Game Development
                </h1>
              <p className="text-xl sm:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed">
                At Novagates, we bring your gaming vision to life with cutting-edge design, engaging gameplay, and powerful technology.
              </p>
              
              {/* Hero Images */}
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12">
                <div className="w-64 h-80 bg-gradient-to-b from-blue-500/20 to-purple-600/20 rounded-lg border border-blue-400/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-4"></div>
                    <p className="text-white/60 text-sm">Cyberpunk Character</p>
                  </div>
                </div>
                <div className="w-64 h-80 bg-gradient-to-b from-pink-500/20 to-purple-600/20 rounded-lg border border-pink-400/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full mx-auto mb-4"></div>
                    <p className="text-white/60 text-sm">Futuristic Warrior</p>
                  </div>
                </div>
                <div className="w-64 h-80 bg-gradient-to-b from-blue-500/20 to-pink-600/20 rounded-lg border border-blue-400/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-pink-500 rounded-full mx-auto mb-4"></div>
                    <p className="text-white/60 text-sm">Tech Warrior</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-16">
              {features.map((feature, index) => (
                <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">{feature.number}</span>
                      </div>
                      <h3 className="text-3xl font-bold text-white">{feature.title}</h3>
                    </div>
                    <p className="text-xl text-white/80 leading-relaxed">
                          {feature.description}
                        </p>
                            </div>
                  <div className="flex-1">
                    <div className="w-full h-64 bg-slate-700/50 rounded-lg border border-white/10 flex items-center justify-center">
                      <div className="text-center">
                        <feature.icon className="w-16 h-16 text-white/40 mx-auto mb-4" />
                        <p className="text-white/60">Feature Preview</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Solutions Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Application Solutions We Deliver
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                From enterprise solutions to consumer apps, we cover every domain
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              {applicationSolutions.map((solution, index) => (
                <div key={index} className="flex flex-col items-center space-y-4">
                  <div className="w-64 h-80 bg-gradient-to-b from-slate-700/50 to-slate-800/50 rounded-lg border border-white/10 flex items-center justify-center">
                    <div className="text-center">
                      <solution.icon className="w-16 h-16 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60 text-sm">Solution Preview</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">{solution.title}</h3>
                    <p className="text-white/80">{solution.description}</p>
                      </div>
                    </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Lifecycle Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Application Development Lifecycle
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                From concept to launch, we're ready to turn your vision into a fully functional app
              </p>
            </div>

            <div className="relative">
              {/* Central Circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/30 rounded-full"></div>
                </div>
              </div>

              {/* Development Steps */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {developmentSteps.map((step, index) => (
                  <div key={index} className="text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-xl font-bold text-white">{step.number}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-white/80 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Let's Build Your Application Today
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              From concept to launch, we're ready to turn your vision into a fully functional app
            </p>
            <Button size="lg" className="bg-slate-800 hover:bg-slate-700 text-white px-12 py-4 text-lg">
              Start My App Project
            </Button>
          </div>
        </section>


        <Footer />
      </div>
    </BackgroundLayout>
  );
}
