"use client"

import { useState } from "react"
import { FileText, Download, Calendar, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api } from "@/trpc/react"

export default function ReportsPage() {
  const { data: reports, isLoading: reportsLoading } = api.reports.getAvailableReports.useQuery()
  const { data: scheduledReports, isLoading: scheduledReportsLoading } = api.reports.getScheduledReports.useQuery()
  const generateReportMutation = api.reports.generateCustomReport.useMutation()

  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateReport = async (type: string, period: string, metrics: string[]) => {
    setIsGenerating(true)
    try {
      await generateReportMutation.mutateAsync({
        type: type as any,
        period,
        metrics,
      })
      // Refresh reports after generation
      window.location.reload()
    } catch (error) {
      console.error("Failed to generate report:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Reports & Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Generate and download comprehensive reports about your AI beauty technologies
        </p>
      </div>

      <Tabs defaultValue="available" className="space-y-6">
        <TabsList>
          <TabsTrigger value="available">Available Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          <TabsTrigger value="custom">Custom Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportsLoading ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Loading reports...</p>
                  </div>
                ) : reports && reports.length > 0 ? (
                  reports.map((report) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                          <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 dark:text-gray-200">{report.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary">{report.type}</Badge>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{report.date}</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">•</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{report.size}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={report.status === "Ready" ? "default" : "secondary"}>{report.status}</Badge>
                        {report.status === "Ready" && (
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No reports available.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Scheduled Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledReportsLoading ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Loading scheduled reports...</p>
                  </div>
                ) : scheduledReports && scheduledReports.length > 0 ? (
                  scheduledReports.map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-gray-200">{report.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {report.frequency} • Next run: {report.nextRun}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                        <Button size="sm" variant="outline">
                          Run Now
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No scheduled reports found.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create Custom Report</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Analytics Report</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Comprehensive analytics including usage, conversion rates, and performance metrics
                    </p>
                    <Button 
                      className="w-full" 
                      onClick={() => handleGenerateReport("Analytics", "Current Period", ["usage", "conversion", "revenue"])}
                      disabled={isGenerating}
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      {isGenerating ? "Generating..." : "Generate Analytics Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Customer Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Detailed customer behavior analysis and segmentation data
                    </p>
                    <Button 
                      className="w-full bg-transparent" 
                      variant="outline"
                      onClick={() => handleGenerateReport("Customer", "Current Period", ["demographics", "behavior", "segmentation"])}
                      disabled={isGenerating}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      {isGenerating ? "Generating..." : "Generate Customer Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Product Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Product sales data with AI technology impact analysis
                    </p>
                    <Button 
                      className="w-full bg-transparent" 
                      variant="outline"
                      onClick={() => handleGenerateReport("Product", "Current Period", ["sales", "performance", "ai_impact"])}
                      disabled={isGenerating}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      {isGenerating ? "Generating..." : "Generate Product Report"}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Technology Usage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      AI technology usage statistics and performance metrics
                    </p>
                    <Button 
                      className="w-full bg-transparent" 
                      variant="outline"
                      onClick={() => handleGenerateReport("Technology", "Current Period", ["usage", "performance", "errors"])}
                      disabled={isGenerating}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      {isGenerating ? "Generating..." : "Generate Tech Report"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
