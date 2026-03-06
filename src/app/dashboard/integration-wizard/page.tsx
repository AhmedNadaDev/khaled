"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  Zap,
  ArrowRight,
  CheckCircle,
  Circle,
  Play,
  Settings,
  Code,
  Globe,
  Smartphone,
  Package,
  Copy,
  ExternalLink
} from "lucide-react"

export default function IntegrationWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedPlatform, setSelectedPlatform] = useState("")

  const steps = [
    { id: 1, title: "Platform Selection", description: "Choose your platform" },
    { id: 2, title: "Technology Setup", description: "Select AI technologies" },
    { id: 3, title: "Configuration", description: "Configure settings" },
    { id: 4, title: "Testing", description: "Test integration" },
    { id: 5, title: "Deployment", description: "Go live" }
  ]

  const platforms = [
    {
      id: 'shopify',
      name: 'Shopify',
      description: 'E-commerce platform integration',
      icon: <Package className="h-6 w-6" />,
      difficulty: 'Easy',
      time: '15 min',
      popular: true
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      description: 'WordPress e-commerce integration',
      icon: <Globe className="h-6 w-6" />,
      difficulty: 'Easy',
      time: '20 min',
      popular: true
    },
    {
      id: 'magento',
      name: 'Magento',
      description: 'Magento 2 platform integration',
      icon: <Package className="h-6 w-6" />,
      difficulty: 'Medium',
      time: '30 min',
      popular: false
    },
    {
      id: 'react',
      name: 'React',
      description: 'React application integration',
      icon: <Code className="h-6 w-6" />,
      difficulty: 'Medium',
      time: '25 min',
      popular: true
    },
    {
      id: 'react-native',
      name: 'React Native',
      description: 'Mobile app integration',
      icon: <Smartphone className="h-6 w-6" />,
      difficulty: 'Advanced',
      time: '45 min',
      popular: false
    },
    {
      id: 'custom',
      name: 'Custom Integration',
      description: 'API-based custom integration',
      icon: <Settings className="h-6 w-6" />,
      difficulty: 'Advanced',
      time: '60 min',
      popular: false
    }
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStepIcon = (stepId: number) => {
    if (stepId < currentStep) {
      return <CheckCircle className="h-5 w-5 text-green-600" />
    } else if (stepId === currentStep) {
      return <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{stepId}</div>
    } else {
      return <Circle className="h-5 w-5 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Integration Wizard</h1>
        <p className="text-gray-600 mt-2">Step-by-step guide to integrate AI beauty technologies</p>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-blue-800">Integration Progress</span>
            <Badge className="bg-blue-600">Step {currentStep} of {steps.length}</Badge>
          </div>
          <Progress value={(currentStep / steps.length) * 100} className="h-2 mb-4" />

          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center">
                {getStepIcon(step.id)}
                <div className="text-center mt-2">
                  <p className="text-sm font-medium text-gray-800">{step.title}</p>
                  <p className="text-xs text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Choose Your Platform</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {platforms.map((platform) => (
                <div
                  key={platform.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    selectedPlatform === platform.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedPlatform(platform.id)}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                      {platform.icon}
                    </div>
                    <div>
                      <h4 className="font-medium flex items-center gap-2">
                        {platform.name}
                        {platform.popular && <Badge variant="outline" className="text-xs">Popular</Badge>}
                      </h4>
                      <p className="text-sm text-gray-600">{platform.description}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <Badge className={getDifficultyColor(platform.difficulty)}>
                      {platform.difficulty}
                    </Badge>
                    <span className="text-sm text-gray-500">{platform.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                disabled={!selectedPlatform}
                onClick={() => setCurrentStep(2)}
              >
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Virtual Try-On</h4>
                    <input type="checkbox" className="w-4 h-4 text-blue-600" defaultChecked />
                  </div>
                  <p className="text-sm text-gray-600">AI-powered makeup and accessories try-on</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Skin Analysis</h4>
                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600">Advanced skin condition analysis</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Find The Look</h4>
                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600">Style matching and product discovery</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Shop The Look</h4>
                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600">Complete look purchasing recommendations</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setCurrentStep(1)}>
                Back
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setCurrentStep(3)}>
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Configuration Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">API Environment</label>
                    <Select defaultValue="production">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="development">Development</SelectItem>
                        <SelectItem value="staging">Staging</SelectItem>
                        <SelectItem value="production">Production</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">API Key</label>
                    <div className="flex gap-2">
                      <Input value="tk_live_•••••••••••••••••••••••••••••••••••••••" readOnly />
                      <Button size="sm" variant="outline">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Webhook URL</label>
                    <Input placeholder="https://your-site.com/webhook" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Brand Theme</label>
                    <Select defaultValue="default">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="custom">Custom Theme</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Installation Code</h4>
                <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm">
                  {selectedPlatform === 'shopify' && (
                    <div>
                      <p>{'<script src="https://cdn.novagates.com/shopify-plugin.js"></script>'}</p>
                      <p>{'<script>NovagatesBeauty.init({ apiKey: "your-api-key" });</script>'}</p>
                    </div>
                  )}
                  {selectedPlatform === 'react' && (
                    <div>
                      <p>npm install @novagates/beauty-sdk</p>
                      <p>import NovagatesBeauty from @novagates/beauty-sdk;</p>
                      <p>{'NovagatesBeauty.init({ apiKey: "your-api-key" });'}</p>
                    </div>
                  )}
                  {!selectedPlatform && (
                    <p>Select a platform to see installation code</p>
                  )}
                </div>
                <Button size="sm" className="mt-2" variant="outline">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Code
                </Button>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setCurrentStep(2)}>
                Back
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setCurrentStep(4)}>
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Test Integration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <h4 className="font-medium text-green-800">Integration Status</h4>
                </div>
                <p className="text-green-700">Your integration is configured and ready for testing</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-800">Test Checklist</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">API Connection Established</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Authentication Verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Circle className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">Virtual Try-On Test</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Circle className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">Event Tracking Test</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-800">Quick Actions</h4>
                  <div className="space-y-2">
                    <Button className="w-full justify-start" variant="outline">
                      <Play className="h-4 w-4 mr-2" />
                      Run Integration Test
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Test Results
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Debug Console
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setCurrentStep(3)}>
                Back
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setCurrentStep(5)}>
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 5 && (
        <Card>
          <CardHeader>
            <CardTitle>Ready to Deploy!</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Integration Complete!</h3>
                <p className="text-gray-600">Your AI beauty technologies are now ready to go live</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Next Steps</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Monitor integration performance in Analytics</li>
                  <li>• Set up usage alerts and notifications</li>
                  <li>• Review documentation for advanced features</li>
                </ul>
              </div>

              <div className="flex gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Zap className="h-4 w-4 mr-2" />
                  Go Live
                </Button>
                <Button variant="outline">
                  View Dashboard
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
