"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Search,
  Book,
  Code,
  Play,
  Download,
  ExternalLink,
  Copy,
  Check,
  Zap,
  Shield,
  Globe,
  Palette,
  Building2,
  Users,
  ArrowRight,
  ChevronRight,
  CheckCircle,
  MessageCircle,
  Github,
  Twitter,
  Linkedin
} from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

export default function Documentation() {
  const [searchQuery, setSearchQuery] = useState("")
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [selectedLanguage, setSelectedLanguage] = useState("javascript")

  // Copy code function
  const copyToClipboard = async (code: string, language: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(language)
      toast.success("Code copied to clipboard!")
      setTimeout(() => setCopiedCode(null), 2000)
    } catch (err) {
      toast.error("Failed to copy code")
    }
  }

  // Code examples
  const codeExamples = {
    javascript: `// Initialize the API client
const apiKey = 'pk_your_api_key_here';
const apiUrl = 'https://api.technogate.com/v1';

// Example: Analyze skin tone
async function analyzeSkinTone(imageUrl) {
  const response = await fetch(apiUrl + '/analyze/skin-tone', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey
    },
    body: JSON.stringify({
      image_url: imageUrl,
      analysis_type: 'comprehensive'
    })
  });

  const result = await response.json();
  return result;
}`,
    python: `import requests

# Initialize the API client
api_key = 'pk_your_api_key_here'
api_url = 'https://api.technogate.com/v1'

# Example: Analyze skin tone
def analyze_skin_tone(image_url):
    response = requests.post(
        api_url + '/analyze/skin-tone',
        headers={
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + api_key
        },
        json={
            'image_url': image_url,
            'analysis_type': 'comprehensive'
        }
    )

    return response.json()`,
    curl: `# Example: Analyze skin tone
curl -X POST "https://api.technogate.com/v1/analyze/skin-tone" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer pk_your_api_key_here" \\
  -d '{
    "image_url": "https://example.com/image.jpg",
    "analysis_type": "comprehensive"
  }'`
  }

  // API endpoints
  const apiEndpoints = [
    {
      method: "POST",
      path: "/analyze/skin-tone",
      description: "Analyze skin tone from an image",
      category: "Analysis"
    },
    {
      method: "POST",
      path: "/analyze/brand-identity",
      description: "Analyze brand identity and colors",
      category: "Analysis"
    },
    {
      method: "GET",
      path: "/brands",
      description: "Get all brands for the authenticated user",
      category: "Brands"
    },
    {
      method: "GET",
      path: "/brands/{id}",
      description: "Get a specific brand by ID",
      category: "Brands"
    },
    {
      method: "POST",
      path: "/brands",
      description: "Create a new brand",
      category: "Brands"
    },
    {
      method: "PUT",
      path: "/brands/{id}",
      description: "Update a brand",
      category: "Brands"
    },
    {
      method: "DELETE",
      path: "/brands/{id}",
      description: "Delete a brand",
      category: "Brands"
    }
  ]

  // Filter endpoints based on search
  const filteredEndpoints = apiEndpoints.filter(endpoint =>
    endpoint.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
    endpoint.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    endpoint.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Quick start steps
  const quickStartSteps = [
    {
      step: 1,
      title: "Get Your API Key",
      description: "Sign up for an account and obtain your API key from the dashboard settings.",
      icon: Shield
    },
    {
      step: 2,
      title: "Install SDK (Optional)",
      description: "Install our official SDK for your programming language or use direct HTTP requests.",
      icon: Download
    },
    {
      step: 3,
      title: "Make Your First Request",
      description: "Start with a simple skin tone analysis to test your integration.",
      icon: Play
    },
    {
      step: 4,
      title: "Explore Features",
      description: "Discover advanced features like brand analysis and team management.",
      icon: Zap
    }
  ]

  // Features
  const features = [
    {
      title: "Skin Tone Analysis",
      description: "Advanced AI-powered skin tone detection and analysis",
      icon: Palette,
      category: "Core Features"
    },
    {
      title: "Brand Identity",
      description: "Comprehensive brand identity and color analysis",
      icon: Building2,
      category: "Core Features"
    },
    {
      title: "Team Management",
      description: "Collaborate with team members and manage permissions",
      icon: Users,
      category: "Collaboration"
    },
    {
      title: "Real-time Processing",
      description: "Fast, real-time analysis with instant results",
      icon: Zap,
      category: "Performance"
    },
    {
      title: "Secure API",
      description: "Enterprise-grade security with API key authentication",
      icon: Shield,
      category: "Security"
    },
    {
      title: "Global CDN",
      description: "Lightning-fast global content delivery network",
      icon: Globe,
      category: "Performance"
    }
  ]

  // FAQ
  const faqs = [
    {
      question: "What image formats are supported?",
      answer: "We support JPEG, PNG, and WebP formats. Images should be at least 200x200 pixels for optimal analysis results. Maximum file size is 10MB."
    },
    {
      question: "How accurate is the skin tone analysis?",
      answer: "Our skin tone analysis has an accuracy rate of 95%+ in controlled lighting conditions. Accuracy may vary based on image quality, lighting, and other environmental factors."
    },
    {
      question: "What are the rate limits?",
      answer: "Rate limits depend on your subscription plan. Starter plans have 100 requests per minute, Professional plans have 1000 requests per minute, and Enterprise plans have custom limits."
    },
    {
      question: "Can I use the API for commercial purposes?",
      answer: "Yes, all our paid plans include commercial usage rights. Please review our Terms of Service for specific usage guidelines and restrictions."
    },
    {
      question: "How do I handle errors?",
      answer: "Our API returns standard HTTP status codes and detailed error messages. Common errors include 400 (Bad Request), 401 (Unauthorized), 429 (Rate Limited), and 500 (Server Error)."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, we use industry-standard encryption and security practices. All API communications are encrypted with TLS 1.2+, and we never store your images permanently."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Book className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  TechnoGate Docs
                </span>
              </Link>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </Link>
              <Link href="/auth" className="text-gray-600 hover:text-gray-900 transition-colors">
                Login
              </Link>
              <Link href="/auth" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            TechnoGate API
            <span className="block text-blue-600">Documentation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Build powerful applications with our AI-powered skin tone analysis and brand identity tools.
            Get started in minutes with our comprehensive API documentation.
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 text-lg border-2 border-gray-200 focus:border-blue-500"
            />
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>99.9% Uptime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span>Real-time Processing</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-blue-500" />
              <span>Enterprise Security</span>
            </div>
          </div>
        </div>

        <Tabs defaultValue="quickstart" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="quickstart">Quick Start</TabsTrigger>
            <TabsTrigger value="api">API Reference</TabsTrigger>
            <TabsTrigger value="examples">Code Examples</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          {/* Quick Start Tab */}
          <TabsContent value="quickstart" className="space-y-8">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Quick Start Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="h-5 w-5 text-blue-600" />
                    Quick Start Guide
                  </CardTitle>
                  <CardDescription>
                    Get up and running with TechnoGate API in 4 simple steps
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {quickStartSteps.map((step) => (
                    <div key={step.step} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">{step.step}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Authentication */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    Authentication
                  </CardTitle>
                  <CardDescription>
                    Secure your API requests with API key authentication
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">Include your API key in the Authorization header:</p>
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                      Authorization: Bearer pk_your_api_key_here
                    </code>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Getting Your API Key</h4>
                    <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
                      <li>Sign up for a TechnoGate account</li>
                      <li>Navigate to Settings → Developer Keys</li>
                      <li>Copy your API key and secret</li>
                      <li>Keep your secret key secure and never share it</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* First Request Example */}
            <Card>
              <CardHeader>
                <CardTitle>Your First API Request</CardTitle>
                <CardDescription>
                  Try this example to analyze skin tone from an image
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-900 rounded-lg p-4 text-white font-mono text-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">curl</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-gray-400 hover:text-white"
                      onClick={() => copyToClipboard(`curl -X POST "https://api.technogate.com/v1/analyze/skin-tone" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer pk_your_api_key_here" \\
  -d '{
    "image_url": "https://example.com/image.jpg",
    "analysis_type": "comprehensive"
  }'`, "curl")}
                    >
                      {copiedCode === "curl" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                  <pre className="whitespace-pre-wrap">
{`curl -X POST "https://api.technogate.com/v1/analyze/skin-tone" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer pk_your_api_key_here" \\
  -d '{
    "image_url": "https://example.com/image.jpg",
    "analysis_type": "comprehensive"
  }'`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* API Reference Tab */}
          <TabsContent value="api" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
                <CardDescription>
                  Complete reference of all available API endpoints
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredEndpoints.map((endpoint, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge
                            variant={endpoint.method === "GET" ? "default" :
                                   endpoint.method === "POST" ? "secondary" :
                                   endpoint.method === "PUT" ? "outline" : "destructive"}
                          >
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                            {endpoint.path}
                          </code>
                          <Badge variant="outline" className="text-xs">
                            {endpoint.category}
                          </Badge>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{endpoint.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Code Examples Tab */}
          <TabsContent value="examples" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Code Examples</CardTitle>
                <CardDescription>
                  Ready-to-use code examples in multiple programming languages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Language Selector */}
                  <div className="flex items-center space-x-4">
                    <Label>Language:</Label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="curl">cURL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Code Example */}
                  <div className="bg-gray-900 rounded-lg p-4 text-white font-mono text-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">{(selectedLanguage || "javascript").toUpperCase()}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-gray-400 hover:text-white"
                        onClick={() => copyToClipboard(codeExamples[selectedLanguage as keyof typeof codeExamples] || "", selectedLanguage)}
                      >
                        {copiedCode === selectedLanguage ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <pre className="whitespace-pre-wrap overflow-x-auto">
                      {codeExamples[selectedLanguage as keyof typeof codeExamples] || ""}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Features Tab */}
          <TabsContent value="features" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="outline" className="text-xs">
                      {feature.category}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* FAQ Tab */}
          <TabsContent value="faq" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>
                  Common questions and answers about TechnoGate API
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={"item-" + index}>
                      <AccordionTrigger className="text-start">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl mb-6 opacity-90">
                Join thousands of developers building amazing applications with TechnoGate API
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                    Get Your API Key
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                    Contact Support
                    <MessageCircle className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Book className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">TechnoGate</span>
              </div>
              <p className="text-gray-400 mb-4">
                Powerful AI-powered skin tone analysis and brand identity tools for modern applications.
              </p>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Github className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Features</Link></li>
                <li><Link href="#" className="hover:text-white">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white">API Reference</Link></li>
                <li><Link href="#" className="hover:text-white">SDKs</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/support" className="hover:text-white">Documentation</Link></li>
                <li><Link href="/support" className="hover:text-white">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white">Status</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">About</Link></li>
                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                <li><Link href="#" className="hover:text-white">Careers</Link></li>
                <li><Link href="#" className="hover:text-white">Legal</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TechnoGate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
