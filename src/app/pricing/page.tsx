"use client";
import { Footer } from "@/components/templates/footer";
import NovaGatesNavbar from "@/components/nav/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { defaultTechLaunchDict } from "@/utils/default-dict";
import {
  Check,
  X,
  ChevronRight,
  Globe,
  Smartphone,
  Star
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const pricingPlans = [
    {
      name: "Basic",
      price: isYearly ? "$66" : "$66",
      period: "/month",
      features: [
        { name: "Technologies", value: "1" },
        { name: "360° Virtual Tour", value: "✓", included: true },
        { name: "Integrated SKUs", value: "30" },
        { name: "Try-on Sessions", value: "1750" },
        { name: "Language", value: "1" },
        { name: "Admin Accounts", value: "1" },
        { name: "Domains", value: "1" },
        { name: "Business Insights", value: "✗", included: false },
        { name: "Email Support", value: "✓", included: true },
        { name: "AI Agent Support", value: "✗", included: false },
        { name: "Live Ticketing", value: "✓", included: true },
        { name: "24/7 Live Support", value: "✗", included: false }
      ],
      buttonText: "Get Started",
      trialText: "14 Days Free Trial"
    },
    {
      name: "Pro",
      price: isYearly ? "$125" : "$125",
      period: "/month",
      features: [
        { name: "Technologies", value: "1" },
        { name: "360° Virtual Tour", value: "✓", included: true },
        { name: "Integrated SKUs", value: "60" },
        { name: "Try-on Sessions", value: "6500" },
        { name: "Language", value: "1" },
        { name: "Admin Accounts", value: "3" },
        { name: "Domains", value: "1" },
        { name: "Business Insights", value: "✓", included: true },
        { name: "Email Support", value: "✓", included: true },
        { name: "AI Agent Support", value: "✓", included: true },
        { name: "Live Ticketing", value: "✓", included: true },
        { name: "24/7 Live Support", value: "✗", included: false }
      ],
      buttonText: "Get Started",
      trialText: "14 Days Free Trial"
    },
    {
      name: "Enterprise",
      price: "All Inclusive Plan",
      period: "",
      features: [
        { name: "Technologies", value: "1" },
        { name: "360° Virtual Tour", value: "✓", included: true },
        { name: "Integrated SKUs", value: "By Request" },
        { name: "Try-on Sessions", value: "By Request" },
        { name: "Language", value: "2" },
        { name: "Admin Accounts", value: "10" },
        { name: "Domains", value: "By Request" },
        { name: "Business Insights", value: "✓", included: true },
        { name: "Email Support", value: "✓", included: true },
        { name: "AI Agent Support", value: "✓", included: true },
        { name: "Live Ticketing", value: "✓", included: true },
        { name: "24/7 Live Support", value: "✓", included: true }
      ],
      buttonText: "Contact Us",
      trialText: "14 Days Free Trial"
    }
  ];

  const tools = [
    "Before / After",
    "Take Photo",
    "Download Photo",
    "Upload Photo or Video or Model",
    "Share Photo or Video",
    "Screen Recording",
    "Reset Option",
    "Flip Camera",
    "Full Screen View"
  ];

  const onDemandServices = [
    "SDK & Plugin Licenses",
    "White Label Service"
  ];

  return (
    <div className="min-h-screen bg-[#0C111D] text-white">
      {/* Navigation */}
      <div className="absolute w-full z-50">
        <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />
      </div>

      {/* Breadcrumb */}
      <div className="pt-20 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-white">Gates</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/tech" className="hover:text-white">Visualization Tech Gate</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/hub" className="hover:text-white">Makeup Hub</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">3D View</span>
          </nav>
        </div>
      </div>

        {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6">
            <Badge className="bg-green-500 text-white px-4 py-2">
              Technology
                </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              360° Virtual Tour
                </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Virtual try-on technology for lip colors and shades.
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center space-x-4 mt-8">
              <span className={`text-sm ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isYearly ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isYearly ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm ${isYearly ? 'text-white' : 'text-gray-400'}`}>Yearly</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-12 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            {/* Left Side - GATE Plans Text */}
            <div className="hidden lg:block">
              <div className="text-6xl font-bold text-white/20 transform -rotate-90 origin-left">
                GATE
              </div>
              <div className="text-6xl font-bold text-white/20 transform -rotate-90 origin-left mt-4">
                PLANS
              </div>
              <div className="flex space-x-2 mt-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 animate-pulse" style={{animationDelay: `${i * 0.2}s`}} />
                ))}
              </div>
            </div>

            {/* Right Side - Pricing Cards */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 relative">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-white mb-2">
                        {plan.price}
                      <span className="text-lg text-gray-400">{plan.period}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                      {plan.buttonText}
                    </Button>
                    <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                      {plan.trialText}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            </div>
                          </div>
        </section>

      {/* Features & Inclusions Table */}
      <section className="py-12 px-4 sm:px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Features & Inclusions</h2>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-start p-6 text-white font-semibold">Features & Inclusions</th>
                    <th className="text-center p-6 text-white font-semibold">Basic</th>
                    <th className="text-center p-6 text-white font-semibold">Pro</th>
                    <th className="text-center p-6 text-white font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300 font-semibold">Overview</td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Technologies</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">1</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">360° Virtual Tour</td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Integrated SKUs</td>
                    <td className="p-6 text-center text-white">30</td>
                    <td className="p-6 text-center text-white">60</td>
                    <td className="p-6 text-center text-white">By Request</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Try-on Sessions</td>
                    <td className="p-6 text-center text-white">1750</td>
                    <td className="p-6 text-center text-white">6500</td>
                    <td className="p-6 text-center text-white">By Request</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Language</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">2</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300 font-semibold">Systems</td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Admin Accounts</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">3</td>
                    <td className="p-6 text-center text-white">10</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Domains</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">1</td>
                    <td className="p-6 text-center text-white">By Request</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Business Insights</td>
                    <td className="p-6 text-center"><X className="h-5 w-5 text-red-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300 font-semibold">Support</td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Email Support</td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">AI Agent Support</td>
                    <td className="p-6 text-center"><X className="h-5 w-5 text-red-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-gray-300">Live Ticketing</td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-300">24/7 Live Support</td>
                    <td className="p-6 text-center"><X className="h-5 w-5 text-red-400 mx-auto" /></td>
                    <td className="p-6 text-center"><X className="h-5 w-5 text-red-400 mx-auto" /></td>
                    <td className="p-6 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
                          </div>
                        </div>
                      </div>
        </section>

      {/* Tools Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-green-400 mb-2">Tools</h2>
            <p className="text-gray-300">Available in all plans and technologies</p>
                      </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors">
                <span className="text-white">{tool}</span>
                <Check className="h-5 w-5 text-green-400" />
                    </div>
              ))}
                  </div>
                </div>
        </section>

      {/* On-Demand Services Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-green-400 mb-2">On-Demand Services</h2>
            <p className="text-gray-300">Available upon request</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {onDemandServices.map((service, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-white text-lg">{service}</span>
                </div>
                <Button className="bg-green-500 hover:bg-green-600 text-white">
                  Contact Us
                </Button>
              </div>
            ))}
          </div>
          </div>
        </section>

        <Footer dict={defaultTechLaunchDict} locale="en" />
      </div>
  );
}