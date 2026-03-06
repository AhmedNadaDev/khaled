import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, Eye, Target, Sparkles, Palette, Camera, Heart } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api } from "@/trpc/react"
import { TechnologyDistributionChart, UsageTrendsChart } from "@/components/insights-charts"
// import { TechnologyDistributionChart, UsageTrendsChart } from "@/components/analytics-charts"

export default function AnalyticsPage() {
  const { data: analyticsData, isLoading: isLoadingAnalytics } = api.analyticsWizard.getWizardAnalytics.useQuery();
  const { data: distributionData, isLoading: isLoadingDistribution } = api.analyticsWizard.getFeatureUsageDistribution.useQuery();

  // Helper function to get icon based on technology name
  const getTechnologyIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('virtual') || lowerName.includes('try')) return Eye;
    if (lowerName.includes('skin') || lowerName.includes('analysis')) return Sparkles;
    if (lowerName.includes('accessories')) return Palette;
    if (lowerName.includes('makeup')) return Camera;
    return Heart;
  };

  // Helper function to get color based on technology name
  const getTechnologyColor = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('virtual') || lowerName.includes('try')) return "purple";
    if (lowerName.includes('skin') || lowerName.includes('analysis')) return "green";
    if (lowerName.includes('accessories')) return "blue";
    if (lowerName.includes('makeup')) return "orange";
    return "purple";
  };
  return (
    <div className="space-y-6">
      <div className="bg-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Technology Usage Analytics</h1>
        <p className="text-blue-100">Deep insights into your AI beauty technologies performance</p>
      </div>

      <Tabs defaultValue="usage" className="space-y-6">
        <TabsList className="bg-white border border-gray-200">
          <TabsTrigger value="usage" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
            Usage Analytics
          </TabsTrigger>
          <TabsTrigger value="conversion" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
            Conversion & ROI
          </TabsTrigger>
          <TabsTrigger value="behavior" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
            User Behavior
          </TabsTrigger>
        </TabsList>

        <TabsContent value="usage" className="space-y-6">
          {isLoadingAnalytics ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : analyticsData?.subscribedGroups ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {analyticsData.subscribedGroups.map((group) => {
                const IconComponent = getTechnologyIcon(group.name);
                const color = getTechnologyColor(group.name);
                return (
                  <StatCard
                    key={group.id}
                    title={group.name}
                    value={group.isUnlimited ? "Unlimited" : `${group.percentage}%`}
                    icon={IconComponent}
                    color={color}
                  />
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No subscribed technologies found</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {isLoadingDistribution ? (
              <>
                <div className="h-[400px] bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
                <div className="h-[400px] bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
              </>
            ) : (
              <>
                <TechnologyDistributionChart technologyDistribution={distributionData || []} />
                <UsageTrendsChart usageTrends={analyticsData?.usageTrends || []} />
              </>
            )}
          </div>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Overall Conversion Rate"
              value="23.8%"
              icon={Target}
              color="green"
            />
            <StatCard
              title="Average Order Value"
              value="$127.50"
              icon={TrendingUp}
              color="blue"
            />
            <StatCard
              title="ROI from AI Tech"
              value="340%"
              icon={TrendingUp}
              color="purple"
            />
          </div>

          <Card className="bg-white border border-gray-200 shadow-md">
            <CardHeader>
              <CardTitle className="text-gray-800">Conversion by Technology</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { tech: "Virtual Try-On", rate: 28.5, orders: 1240 },
                  { tech: "Skin Analysis", rate: 19.2, orders: 856 },
                  { tech: "Find The Look", rate: 31.8, orders: 1580 },
                  { tech: "Face Analyzer", rate: 15.7, orders: 692 },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">{item.tech}</p>
                      <p className="text-sm text-gray-600">{item.orders} orders</p>
                    </div>
                    <div className="text-end">
                      <p className="text-2xl font-bold text-gray-800">{item.rate}%</p>
                      <p className="text-sm text-green-600">conversion rate</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behavior" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* <ChartCard title="User Demographics" /> */}

            <Card className="bg-white border border-gray-200 shadow-md">
              <CardHeader>
                <CardTitle className="text-gray-800">Session Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { metric: "Average Session Duration", value: "4m 32s", trend: "+12%" },
                  { metric: "Pages per Session", value: "3.2", trend: "+8%" },
                  { metric: "Bounce Rate", value: "24.5%", trend: "-15%" },
                  { metric: "Return User Rate", value: "68.3%", trend: "+22%" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">{item.metric}</span>
                    <div className="text-end">
                      <p className="font-bold text-gray-800">{item.value}</p>
                      <p className="text-sm text-green-600">{item.trend}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
