"use client"
import { ChartCard } from "@/components/chart-card"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, Eye, Target } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { api } from "@/trpc/react"
import { useSession } from "next-auth/react"
import { useActiveTeam } from "@/hooks/use-active-team"
import { useTeamDataRefresh } from "@/hooks/use-team-data-refresh"
import dynamic from "next/dynamic"

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false })

export default function AnalyticsPage() {
  const { data: session } = useSession();
  const { activeTeam } = useActiveTeam(); // Get active team from context
  useTeamDataRefresh(); // Setup team data refresh

  // Check subscription first - for team active, check team subscription
  const { data: subscriptionData, isLoading: subscriptionLoading } = api.subscription.getMySubscription.useQuery(
    undefined,
    {
      enabled: !!session?.user,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        console.log("No active subscription found");
      }
    }
  );

  // Check if user has any subscription (for team queries, we still need user to have subscription)
  const hasActiveSubscription = !!subscriptionData;
  const isSubscriptionLoading = subscriptionLoading;

  // Use team-based analytics queries if activeTeam is available
  const { data: usageAnalytics, isLoading, error } = api.dashboard.getUsageAnalytics.useQuery(
    undefined,
    { enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id }
  )

  const { data: teamUsageAnalytics, isLoading: teamUsageLoading, error: teamUsageError } = api.dashboard.getTeamUsageAnalytics.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        console.log("Team usage analytics error:", error.message);
      }
    }
  )

  const { data: conversionAnalytics, isLoading: conversionLoading, error: conversionError } = api.dashboard.getConversionAnalytics.useQuery(
    undefined,
    { enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id }
  )

  const { data: teamConversionAnalytics, isLoading: teamConversionLoading, error: teamConversionError } = api.dashboard.getTeamConversionAnalytics.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        console.log("Team conversion analytics error:", error.message);
      }
    }
  )

  const { data: behaviorAnalytics, isLoading: behaviorLoading, error: behaviorError } = api.dashboard.getUserBehaviorAnalytics.useQuery(
    undefined,
    { enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id }
  )

  const { data: teamBehaviorAnalytics, isLoading: teamBehaviorLoading, error: teamBehaviorError } = api.dashboard.getTeamBehaviorAnalytics.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        console.log("Team behavior analytics error:", error.message);
      }
    }
  )

  // Use team data if available, otherwise fallback to user data
  const finalUsageAnalytics = activeTeam?.id ? teamUsageAnalytics : usageAnalytics;
  const finalConversionAnalytics = activeTeam?.id ? teamConversionAnalytics : conversionAnalytics;
  const finalBehaviorAnalytics = activeTeam?.id ? teamBehaviorAnalytics : behaviorAnalytics;
  const finalUsageLoading = activeTeam?.id ? teamUsageLoading : isLoading;
  const finalConversionLoading = activeTeam?.id ? teamConversionLoading : conversionLoading;
  const finalBehaviorLoading = activeTeam?.id ? teamBehaviorLoading : behaviorLoading;
  const finalUsageError = activeTeam?.id ? teamUsageError : error;
  const finalConversionError = activeTeam?.id ? teamConversionError : conversionError;
  const finalBehaviorError = activeTeam?.id ? teamBehaviorError : behaviorError;

  const topDistribution = (finalUsageAnalytics?.distribution || []).slice(0, 4)
  const icons = [Eye, Users, Target, TrendingUp]

  // Loading state - check subscription first
  if (isSubscriptionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
            {activeTeam?.id ? `Checking subscription for ${activeTeam.name}...` : "Checking subscription..."}
          </h2>
        </div>
      </div>
    );
  }

  // Check for team subscription errors
  const hasTeamSubscriptionError = activeTeam?.id && (
    teamUsageError?.message?.includes("No active subscription found for this team") ||
    teamConversionError?.message?.includes("No active subscription found for this team") ||
    teamBehaviorError?.message?.includes("No active subscription found for this team")
  );

  // No subscription state - show early without running other queries
  if (!hasActiveSubscription || hasTeamSubscriptionError) {
    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div className="bg-blue-600 rounded-xl p-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">Technology Usage Analytics</h1>
              <p className="text-blue-100">Deep insights into your AI beauty technologies performance</p>
              {activeTeam && (
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                  <span className="text-blue-200 text-sm">Viewing data for: <span className="font-semibold">{activeTeam.name}</span></span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* No Active Subscription Card - Full Width Rectangle */}
        <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/40 rounded-xl flex items-center justify-center shadow-inner">
                <svg className="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {activeTeam?.id ? `No Active Subscription for ${activeTeam.name}` : "No Active Subscription"}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                  {activeTeam?.id
                    ? `The team "${activeTeam.name}" doesn't have an active subscription. Subscribe to a plan to access analytics features and unlock detailed insights into your AI beauty technology performance.`
                    : "Subscribe to a plan to access analytics features and unlock detailed insights into your AI beauty technology performance."
                  }
                </p>
              </div>
            </div>
            <Button
              onClick={() => window.location.href = '/payment'}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Subscribe Now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start">
          <div>
        <h1 className="text-3xl font-bold mb-2">Technology Usage Analytics</h1>
        <p className="text-blue-100">Deep insights into your AI beauty technologies performance</p>
            {activeTeam && (
              <div className="mt-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                <span className="text-blue-200 text-sm">Viewing data for: <span className="font-semibold">{activeTeam.name}</span></span>
              </div>
            )}
          </div>
        </div>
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
          {finalUsageLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[0,1,2,3].map((i) => (
                <div key={i} className="h-28 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : finalUsageError ? (
            <Card className="bg-white border border-red-200">
              <CardContent className="p-4 text-red-600">{finalUsageError.message}</CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topDistribution.map((item, idx) => (
                <StatCard
                  key={item.key}
                  title={item.name}
                  value={`${(item.percentage ?? 0).toFixed(1)}%`}
                  icon={icons[idx % icons.length]}
                  color={["purple","green","blue","orange"][idx % 4]}
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard title="Technology Usage Distribution (All Time)">
              {finalUsageLoading ? (
                <div className="h-[300px] flex items-center justify-center text-gray-500">Loading...</div>
              ) : (finalUsageAnalytics?.distribution || []).length === 0 ? (
                <p className="text-sm text-gray-500">No usage data available.</p>
              ) : (
                <Chart
                  options={{
                    chart: { type: "donut" as const },
                    labels: (finalUsageAnalytics?.distribution || []).map(d => d.name),
                    legend: { position: "bottom" as const },
                    dataLabels: { enabled: true },
                    colors: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"],
                  }}
                  series={(finalUsageAnalytics?.distribution || []).map(d => Math.max(0, d.usageCount || 0))}
                  type="donut"
                  height={300}
                />
              )}
            </ChartCard>

            <ChartCard title="Usage Trends (Last 14 Days)">
              {finalUsageLoading ? (
                <div className="h-[300px] flex items-center justify-center text-gray-500">Loading...</div>
              ) : (finalUsageAnalytics?.trend.total || []).length === 0 ? (
                <p className="text-sm text-gray-500">No trend data.</p>
              ) : (
                <Chart
                  options={{
                    chart: { type: "area" as const, toolbar: { show: false } },
                    dataLabels: { enabled: false },
                    stroke: { curve: "smooth" as const, width: 2 },
                    xaxis: { categories: finalUsageAnalytics?.trend.dates || [] },
                    yaxis: { labels: { formatter: (val: number) => Math.round(val).toString() } },
                    fill: { type: "gradient" as const, gradient: { opacityFrom: 0.4, opacityTo: 0.1 } },
                    colors: ["#3B82F6"],
                  }}
                  series={[
                    { name: "Total Usage", data: finalUsageAnalytics?.trend.total || [] }
                  ]}
                  type="area"
                  height={300}
                />
              )}
            </ChartCard>
          </div>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-6">
          {finalConversionLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0,1,2].map((i) => (
                <div key={i} className="h-28 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : finalConversionError ? (
            <Card className="bg-white border border-red-200">
              <CardContent className="p-4 text-red-600">{finalConversionError.message}</CardContent>
            </Card>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="Overall Conversion Rate"
                  value={`${finalConversionAnalytics?.overall.conversionRate || 0}%`}
                  icon={Target}
                  color="green"
                />
                <StatCard
                  title="Average Order Value"
                  value={`$${finalConversionAnalytics?.overall.avgOrderValue || 0}`}
                  icon={TrendingUp}
                  color="blue"
                />
                <StatCard
                  title="ROI from AI Tech"
                  value={(() => {
                    const roi = finalConversionAnalytics?.overall.roi || 0;
                    if (roi === 0 || !isFinite(roi)) {
                      return "∞";
                    }
                    return `${roi}%`;
                  })()}
                  icon={TrendingUp}
                  color="purple"
                />
              </div>

              {/* ROI Breakdown Detail */}
              {finalConversionAnalytics?.overall.roiBreakdown && (
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-gray-800">ROI Breakdown - Cost vs Return</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <h4 className="font-semibold text-green-800 dark:text-green-200">AI Revenue</h4>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          ${finalConversionAnalytics.overall.roiBreakdown.aiRevenue.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600 dark:text-green-400">Total from products</p>
                      </div>

                      <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <h4 className="font-semibold text-red-800 dark:text-red-200">AI Cost</h4>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                          ${finalConversionAnalytics.overall.roiBreakdown.aiCost.toLocaleString()}
                        </p>
                        <p className="text-sm text-red-600 dark:text-red-400">Subscription cost</p>
                      </div>

                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200">Net Profit</h4>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          ${finalConversionAnalytics.overall.roiBreakdown.netProfit.toLocaleString()}
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400">Revenue - Cost</p>
                      </div>

                                              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <h4 className="font-semibold text-purple-800 dark:text-purple-200">Return per $1</h4>
                          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            {(() => {
                              const returnPerDollar = finalConversionAnalytics.overall.roiBreakdown.returnPerDollar;
                              if (returnPerDollar === 0 || !isFinite(returnPerDollar)) {
                                return "∞";
                              }
                              return `$${returnPerDollar.toFixed(2)}`;
                            })()}
                          </p>
                          <p className="text-sm text-purple-400">Per dollar spent</p>
                        </div>
                    </div>

                    {/* Cost Efficiency Metrics */}
                    <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Cost Efficiency Analysis</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 dark:text-gray-400">Cost per $1 Revenue:</span>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">
                            ${finalConversionAnalytics.overall.roiBreakdown.costPerDollar.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 dark:text-gray-400">ROI Percentage:</span>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">
                            {(() => {
                              const roiPercentage = finalConversionAnalytics.overall.roiBreakdown.roiPercentage;
                              if (roiPercentage === 0 || !isFinite(roiPercentage)) {
                                return "∞";
                              }
                              return `${roiPercentage.toFixed(1)}%`;
                            })()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="bg-white border border-gray-200 shadow-md">
                <CardHeader>
                  <CardTitle className="text-gray-800">Conversion by Technology</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(finalConversionAnalytics?.conversionByTech || []).length === 0 ? (
                      <p className="text-sm text-gray-500">No conversion data available.</p>
                    ) : (
                      (finalConversionAnalytics?.conversionByTech || []).map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-600">{item.totalBuyers} buyers / {item.totalUsers} users</p>
                          </div>
                          <div className="text-end">
                            <p className="text-2xl font-bold text-gray-800">{item.conversionRate.toFixed(1)}%</p>
                            <p className="text-sm text-green-600">conversion rate</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

                  <TabsContent value="behavior" className="space-y-6">
            {finalBehaviorLoading ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[0,1].map((i) => (
                  <div key={i} className="h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : finalBehaviorError ? (
              <Card className="bg-white border border-red-200">
                <CardContent className="p-4 text-red-600">{finalBehaviorError.message}</CardContent>
              </Card>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ChartCard title="User Demographics by Location">
                    {finalBehaviorAnalytics?.demographics && finalBehaviorAnalytics.demographics.length > 0 ? (
                      <Chart
                        options={{
                          chart: { type: "pie" as const },
                          labels: finalBehaviorAnalytics.demographics.map(d => d.location),
                          legend: { position: "bottom" as const },
                          dataLabels: { enabled: true },
                          colors: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"],
                        }}
                        series={finalBehaviorAnalytics.demographics.map(d => d.count)}
                        type="pie"
                        height={300}
                      />
                    ) : (
                      <p className="text-sm text-gray-500">No demographics data available.</p>
                    )}
                  </ChartCard>

                  <Card className="bg-white border border-gray-200 shadow-md">
                    <CardHeader>
                      <CardTitle className="text-gray-800">Session Insights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        {
                          metric: "Total Sessions",
                          value: finalBehaviorAnalytics?.sessionInsights.totalSessions.toLocaleString() || "0",
                          trend: "Total across all customers"
                        },
                        {
                          metric: "Total Customers",
                          value: finalBehaviorAnalytics?.sessionInsights.totalCustomers.toLocaleString() || "0",
                          trend: "Active users"
                        },
                        {
                          metric: "Avg Sessions/Customer",
                          value: finalBehaviorAnalytics?.sessionInsights.avgSessionsPerCustomer.toFixed(1) || "0",
                          trend: "Engagement level"
                        },
                        {
                          metric: "Return User Rate",
                          value: `${finalBehaviorAnalytics?.sessionInsights.returnUserRate.toFixed(1) || 0}%`,
                          trend: "Multiple session users"
                        },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="font-medium text-gray-700">{item.metric}</span>
                          <div className="text-end">
                            <p className="font-bold text-gray-800">{item.value}</p>
                            <p className="text-sm text-gray-600">{item.trend}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Technology Preferences */}
                <Card className="bg-white border border-gray-200 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-gray-800">Technology Preferences (Conversion & Sales)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {finalBehaviorAnalytics?.techPreferences && finalBehaviorAnalytics.techPreferences.length > 0 ? (
                        finalBehaviorAnalytics.techPreferences.map((tech, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-800">{tech.featureGroup}</p>
                              <p className="text-sm text-gray-600">
                                {tech.conversionRate.toFixed(1)}% conversion rate
                              </p>
                            </div>
                            <div className="text-end">
                              <p className="text-2xl font-bold text-gray-800">{tech.sales.toLocaleString()}</p>
                              <p className="text-sm text-blue-600">total buyers</p>
                              <p className="text-xs text-gray-500">${tech.revenue.toLocaleString()} revenue</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500">No technology preference data available.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* User Engagement Trends */}
                <ChartCard title="User Engagement Trends (Last 30 Days)">
                  {finalBehaviorAnalytics?.engagementTrends && finalBehaviorAnalytics.engagementTrends.length > 0 ? (
                    <Chart
                      options={{
                        chart: {
                          type: "line" as const,
                          toolbar: { show: false },
                          background: "transparent"
                        },
                        dataLabels: { enabled: false },
                        stroke: {
                          curve: "smooth" as const,
                          width: 4,
                          colors: ["#3B82F6"]
                        },
                        xaxis: {
                          categories: finalBehaviorAnalytics.engagementTrends.map(t => t.date),
                          type: "datetime" as const,
                          labels: {
                            style: {
                              colors: "#6B7280",
                              fontSize: "12px"
                            }
                          },
                          axisBorder: {
                            color: "#E5E7EB"
                          }
                        },
                        yaxis: {
                          labels: {
                            formatter: (val: number) => Math.round(val).toString(),
                            style: {
                              colors: "#6B7280",
                              fontSize: "12px"
                            }
                          },
                          title: {
                            text: "Usage Count",
                            style: {
                              color: "#374151",
                              fontSize: "14px",
                              fontWeight: "600"
                            }
                          },
                          axisBorder: {
                            color: "#E5E7EB"
                          },
                          grid: {
                            color: "#F3F4F6"
                          }
                        },
                        fill: {
                          type: "solid" as const,
                          opacity: 0.1
                        },
                        colors: ["#3B82F6"],
                        grid: {
                          borderColor: "#F3F4F6",
                          strokeDashArray: 4
                        },
                        tooltip: {
                          x: { format: "MMM dd" },
                          theme: "light",
                          style: {
                            fontSize: "12px"
                          }
                        },
                        markers: {
                          size: 6,
                          colors: ["#3B82F6"],
                          strokeColors: "#FFFFFF",
                          strokeWidth: 2,
                          hover: {
                            size: 8
                          }
                        }
                      }}
                      series={[{
                        name: "Daily Usage",
                        data: finalBehaviorAnalytics.engagementTrends.map(t => t.usage)
                      }]}
                      type="line"
                      height={300}
                    />
                  ) : (
                    <p className="text-sm text-gray-500">No engagement trend data available.</p>
                  )}
                </ChartCard>
              </>
            )}
          </TabsContent>
      </Tabs>
    </div>
  )
}
