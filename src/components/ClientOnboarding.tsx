
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Circle, ArrowRight, Play, FileText, Settings, Zap } from "lucide-react"

interface OnboardingStep {
  id: number
  title: string
  description: string
  status: 'completed' | 'current' | 'pending'
  estimatedTime: string
}

export function ClientOnboarding() {
  const [currentStep, setCurrentStep] = useState(2)
  
  const onboardingSteps: OnboardingStep[] = [
    {
      id: 1,
      title: "Account Setup",
      description: "Create your brand account and basic configuration",
      status: "completed",
      estimatedTime: "5 min"
    },
    {
      id: 2,
      title: "Technology Selection",
      description: "Choose AI beauty technologies for your brand",
      status: "current",
      estimatedTime: "10 min"
    },
    {
      id: 3,
      title: "Integration Setup",
      description: "Install SDK and configure API keys",
      status: "pending",
      estimatedTime: "15 min"
    },
    {
      id: 4,
      title: "Testing & Validation",
      description: "Test features and validate implementation",
      status: "pending",
      estimatedTime: "20 min"
    },
    {
      id: 5,
      title: "Go Live",
      description: "Deploy to production and start serving customers",
      status: "pending",
      estimatedTime: "5 min"
    }
  ]

  const getStepIcon = (status: string, stepId: number) => {
    if (status === 'completed') {
      return <CheckCircle className="h-5 w-5 text-green-600" />
    } else if (status === 'current') {
      return <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{stepId}</div>
    } else {
      return <Circle className="h-5 w-5 text-gray-400" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Client Onboarding Wizard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Progress Overview */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-800">Onboarding Progress</span>
              <Badge className="bg-blue-600">Step {currentStep} of {onboardingSteps.length}</Badge>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / onboardingSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Steps List */}
          <div className="space-y-4">
            {onboardingSteps.map((step, index) => (
              <div 
                key={step.id} 
                className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                  step.status === 'current' ? 'bg-blue-50 border-blue-200' : 
                  step.status === 'completed' ? 'bg-green-50 border-green-200' :
                  'bg-gray-50 border-gray-200'
                }`}
              >
                {getStepIcon(step.status, step.id)}
                
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{step.title}</h4>
                  <p className="text-sm text-gray-600">{step.description}</p>
                  <span className="text-xs text-gray-500">{step.estimatedTime}</span>
                </div>

                {step.status === 'current' && (
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Play className="h-4 w-4 mr-1" />
                    Continue
                  </Button>
                )}

                {step.status === 'completed' && (
                  <Button size="sm" variant="outline">
                    <FileText className="h-4 w-4 mr-1" />
                    Review
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="border-t pt-4">
            <h5 className="font-medium text-gray-800 mb-3">Quick Start Resources</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Button variant="outline" className="justify-start">
                <Play className="h-4 w-4 mr-2" />
                Video Tutorial
              </Button>
              <Button variant="outline" className="justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Setup Guide
              </Button>
              <Button variant="outline" className="justify-start">
                <Zap className="h-4 w-4 mr-2" />
                Demo Environment
              </Button>
              <Button variant="outline" className="justify-start">
                <Settings className="h-4 w-4 mr-2" />
                Configuration Tool
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
