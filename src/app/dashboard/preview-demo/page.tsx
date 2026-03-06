"use client"

import { useState } from "react"
import { Play, Settings, Download, RefreshCw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PreviewDemoPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [confidence, setConfidence] = useState([85])
  const [analysisType, setAnalysisType] = useState("comprehensive")
  const [results, setResults] = useState({
    skinTone: "Medium Warm",
    skinType: "Combination",
    concerns: ["Fine Lines", "Uneven Tone"],
    recommendations: ["Hydrating Foundation - Shade 4W2", "Color Correcting Primer", "Vitamin C Serum"],
  })

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Preview Demo</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Test and preview your AI beauty technologies in real-time
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Demo Interface */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                Live Demo Interface
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Demo Image Area */}
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="w-48 h-48 bg-gradient-to-br from-pink-200 to-purple-300 rounded-full flex items-center justify-center">
                    <span className="text-gray-600 text-sm">Demo Face</span>
                  </div>

                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-white text-center">
                        <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" />
                        <p>Analyzing...</p>
                      </div>
                    </div>
                  )}

                  {/* Analysis Overlay */}
                  <div className="absolute top-4 left-4 space-y-2">
                    <Badge className="bg-blue-600">Skin Analysis Active</Badge>
                    <Badge variant="outline">Confidence: {confidence[0]}%</Badge>
                  </div>
                </div>

                {/* Demo Controls */}
                <div className="flex gap-2">
                  <Button onClick={handleAnalyze} disabled={isAnalyzing} className="flex-1">
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Start Analysis
                      </>
                    )}
                  </Button>
                  <Button variant="outline">Upload Image</Button>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="analysis" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="analysis">Skin Analysis</TabsTrigger>
                  <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                  <TabsTrigger value="data">Raw Data</TabsTrigger>
                </TabsList>

                <TabsContent value="analysis" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-blue-600 dark:text-blue-400">Skin Tone</p>
                      <p className="font-semibold text-blue-800 dark:text-blue-200">{results.skinTone}</p>
                    </div>
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-green-600 dark:text-green-400">Skin Type</p>
                      <p className="font-semibold text-green-800 dark:text-green-200">{results.skinType}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <p className="text-sm text-orange-600 dark:text-orange-400 mb-2">Detected Concerns</p>
                    <div className="flex gap-2">
                      {results.concerns.map((concern, index) => (
                        <Badge key={index} variant="outline">
                          {concern}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="recommendations" className="space-y-3">
                  {results.recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <span className="font-medium">{rec}</span>
                      <Button size="sm" variant="outline">
                        View Product
                      </Button>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="data">
                  <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                    {JSON.stringify(
                      {
                        confidence: confidence[0],
                        analysisType,
                        results,
                        timestamp: new Date().toISOString(),
                      },
                      null,
                      2,
                    )}
                  </pre>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Settings Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Demo Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Analysis Confidence</label>
                <Slider value={confidence} onValueChange={setConfidence} max={100} step={1} />
                <p className="text-xs text-gray-600 dark:text-gray-400">Current: {confidence[0]}%</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Analysis Type</label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Quick Scan</span>
                    <input
                      type="radio"
                      name="analysisType"
                      value="quick"
                      checked={analysisType === "quick"}
                      onChange={(e) => setAnalysisType(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Comprehensive</span>
                    <input
                      type="radio"
                      name="analysisType"
                      value="comprehensive"
                      checked={analysisType === "comprehensive"}
                      onChange={(e) => setAnalysisType(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Deep Analysis</span>
                    <input
                      type="radio"
                      name="analysisType"
                      value="deep"
                      checked={analysisType === "deep"}
                      onChange={(e) => setAnalysisType(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Show Confidence Scores</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Real-time Processing</span>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Debug Mode</span>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Processing Time</span>
                <span className="text-sm font-medium">1.2s</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Accuracy Rate</span>
                <span className="text-sm font-medium">94.8%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">API Calls Used</span>
                <span className="text-sm font-medium">47/1000</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Export Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Download Results (JSON)
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export as PDF Report
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Save Demo Session
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
