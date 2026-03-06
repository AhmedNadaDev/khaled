"use client";
import { Footer } from "@/components/templates/footer";
import BackgroundLayout from "@/components/container/background-layout";
import { Button } from "@/components/ui/button";
import {
  Code,
  Shield,
  Layers,
  TrendingUp,
  Globe,
  Eye,
  Database,
  Target,
  Palette,
  Wrench,
  Rocket
} from "lucide-react";

export default function BuildAppPage() {
  const features = [
    {
      number: "01",
      title: "Custom Architecture",
      description: "Built around your specific business workflows and technology stack."
    },
    {
      number: "02",
      title: "Enterprise-Grade Security",
      description: "Protect sensitive data with advanced encryption and compliance measures."
    },
    {
      number: "03",
      title: "API-First Approach",
      description: "Seamlessly connect with mobile apps, web platforms, and third-party services."
    },
    {
      number: "04",
      title: "Future-Ready Scalability",
      description: "Handle growth without worrying about downtime or slow performance."
    }
  ];

  const applicationSolutions = [
    {
      title: "Web Applications",
      icon: Globe
    },
    {
      title: "AR/VR Applications",
      icon: Eye
    },
    {
      title: "AI-Powered Applications",
      icon: Database
    }
  ];

  const developmentSteps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "Define goals, features, and target audience."
    },
    {
      number: "02",
      title: "Design & Prototyping",
      description: "Craft an interactive blueprint of the application."
    },
    {
      number: "03",
      title: "Development",
      description: "Build with best-in-class frameworks and coding standards."
    },
    {
      number: "04",
      title: "Testing & Quality Assurance",
      description: "Ensure smooth functionality and bug-free performance."
    },
    {
      number: "05",
      title: "Deployment",
      description: "Launch on app stores, marketplaces, or internal systems."
    },
    {
      number: "06",
      title: "Support & Enhancement",
      description: "Keep your app secure, updated, and competitive."
    }
  ];

  return (
    <BackgroundLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 text-center lg:text-start space-y-8">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Smart, Scalable, and UserCentric App Development
                </h1>
                <p className="text-xl sm:text-2xl text-white/80 max-w-4xl leading-relaxed">
                  We create mobile apps, desktop tools, and multi-platform solutions that combine cutting-edge technology with intuitive design. Our approach ensures your applications are not just functional, but truly engaging for your users.
                </p>
                <Button size="lg" className="bg-white hover:bg-gray-100 text-black px-8 py-4 text-lg border border-blue-500">
                  Start My App Project
                </Button>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  <div className="w-80 h-96 bg-gradient-to-b from-slate-800/80 to-slate-900/80 rounded-lg border border-white/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Phone mockup 1 */}
                        <div className="w-24 h-48 bg-slate-800 rounded-2xl border-2 border-white/20 relative z-10 transform rotate-12">
                          <div className="absolute inset-2 bg-gradient-to-b from-blue-500 to-purple-600 rounded-xl"></div>
                          <div className="absolute top-4 left-2 right-2 h-2 bg-white/30 rounded"></div>
                          <div className="absolute top-8 left-3 right-3 h-1 bg-white/20 rounded"></div>
                          <div className="absolute top-12 left-3 right-3 h-1 bg-white/20 rounded"></div>
                        </div>
                        {/* Phone mockup 2 */}
                        <div className="w-24 h-48 bg-slate-800 rounded-2xl border-2 border-white/20 absolute top-0 left-0 transform -rotate-6">
                          <div className="absolute inset-2 bg-gradient-to-b from-pink-500 to-blue-600 rounded-xl"></div>
                          <div className="absolute top-4 left-2 right-2 h-2 bg-white/30 rounded"></div>
                          <div className="absolute top-8 left-3 right-3 h-1 bg-white/20 rounded"></div>
                          <div className="absolute top-12 left-3 right-3 h-1 bg-white/20 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Glowing rings */}
                  <div className="absolute inset-0 rounded-full border-2 border-pink-400/30 animate-pulse"></div>
                  <div className="absolute inset-4 rounded-full border-2 border-blue-400/30 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Our App Development Stand Out Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Why Our App Development Stand Out
              </h2>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="w-full h-96 bg-gradient-to-b from-slate-800/80 to-slate-900/80 rounded-lg border border-white/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-3 gap-4 opacity-60">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-sm animate-pulse" style={{animationDelay: `${i * 0.1}s`}}></div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                    <div className="h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mt-2"></div>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-white">{feature.number}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                      <p className="text-white/80 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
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
                From enterprise solutions to consumer apps, we cover every domain.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              {applicationSolutions.map((solution, index) => (
                <div key={index} className="flex flex-col items-center space-y-4">
                  <div className="w-64 h-80 bg-gradient-to-b from-slate-700/50 to-slate-800/50 rounded-lg border border-white/10 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10"></div>
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-full" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: '20px 20px'
                      }}></div>
                    </div>
                    <div className="relative z-10 text-center">
                      <solution.icon className="w-16 h-16 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60 text-sm">Solution Preview</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">{solution.title}</h3>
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
            </div>

            <div className="relative max-w-4xl mx-auto">
              {/* Central Circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center z-10">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/30 rounded-full"></div>
                </div>
              </div>

              {/* Development Steps */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 relative z-20">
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
              From concept to launch, we're ready to turn your vision into a fully functional app.
            </p>
            <Button size="lg" className="bg-white hover:bg-gray-100 text-black px-12 py-4 text-lg border border-blue-500">
              Start My App Project
            </Button>
          </div>
        </section>

        {/* Start Growing With Novagates Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-20 bg-slate-800/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Start Growing With Novagates
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Novagates delivers cutting-edge solutions that are secure, scalable, and customer-focused.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 text-lg border border-white/20">
                Developer portal
              </Button>
              <Button size="lg" className="bg-white hover:bg-gray-100 text-black px-8 py-4 text-lg border border-blue-500">
                Contact Us
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </BackgroundLayout>
  );
}
