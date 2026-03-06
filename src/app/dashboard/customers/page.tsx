"use client"

import { useState } from "react"
import { Users, TrendingUp, UserCheck, Clock, BarChart3, Info } from "lucide-react"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { api } from "@/trpc/react"
import { CustomerCharts } from "@/components/customer-charts"
import { CustomerDetailModal } from "@/components/customer-detail-modal"
import { SegmentDetailModal } from "@/components/segment-detail-modal"
import { useActiveTeam } from "@/hooks/use-active-team"
import { useTeamDataRefresh } from "@/hooks/use-team-data-refresh"
import { useSession } from "next-auth/react"

export default function CustomersPage() {
  const { data: session } = useSession();
  const { activeTeam } = useActiveTeam(); // Get active team from context
  useTeamDataRefresh(); // Setup team data refresh
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isSegmentModalOpen, setIsSegmentModalOpen] = useState(false)
  const [selectedSegment, setSelectedSegment] = useState<string>("")

  // Check subscription first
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

  // Only run customer queries if user has active subscription
  const hasActiveSubscription = !!subscriptionData;

  // Use team-based queries if activeTeam is available, otherwise fallback to user-based
  const { data: stats, isLoading: statsLoading, error: statsError } = api.customers.getCustomerStats.useQuery(
    undefined,
    { enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id }
  )

  const { data: teamStats, isLoading: teamStatsLoading, error: teamStatsError } = api.customers.getTeamCustomerStats.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        console.log("Team customer stats error:", error.message);
      }
    }
  )

  const { data: segments, isLoading: segmentsLoading, error: segmentsError } = api.customers.getCustomerSegments.useQuery(
    undefined,
    { enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id }
  )

  const { data: teamSegments, isLoading: teamSegmentsLoading, error: teamSegmentsError } = api.customers.getTeamCustomerSegments.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        console.log("Team customer segments error:", error.message);
      }
    }
  )

  const { data: allCustomers, isLoading: customersLoading, error: customersError } = api.customers.getAllCustomers.useQuery(
    undefined,
    { enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id }
  )

  const { data: teamAllCustomers, isLoading: teamCustomersLoading, error: teamCustomersError } = api.customers.getTeamAllCustomers.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        console.log("Team all customers error:", error.message);
      }
    }
  )

  // Use team data if available, otherwise fallback to user data
  const finalStats = activeTeam?.id ? teamStats : stats;
  const finalSegments = activeTeam?.id ? teamSegments : segments;
  const finalAllCustomers = activeTeam?.id ? teamAllCustomers : allCustomers;
  const finalStatsLoading = activeTeam?.id ? teamStatsLoading : statsLoading;
  const finalSegmentsLoading = activeTeam?.id ? teamSegmentsLoading : segmentsLoading;
  const finalCustomersLoading = activeTeam?.id ? teamCustomersLoading : customersLoading;
  const finalStatsError = activeTeam?.id ? teamStatsError : statsError;
  const finalSegmentsError = activeTeam?.id ? teamSegmentsError : segmentsError;
  const finalCustomersError = activeTeam?.id ? teamCustomersError : customersError;

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const handleSegmentClick = (segmentName: string) => {
    setSelectedSegment(segmentName)
    setIsSegmentModalOpen(true)
  }

  const getSegmentCustomers = (segmentName: string) => {
    if (!finalAllCustomers) return []
    return finalAllCustomers.filter(customer => customer.segment === segmentName)
  }

  // Loading state - check subscription first
  if (subscriptionLoading) {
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
    teamStatsError?.message?.includes("No active subscription found for this team") ||
    teamSegmentsError?.message?.includes("No active subscription found for this team") ||
    teamCustomersError?.message?.includes("No active subscription found for this team")
  );

  // No subscription state - show early without running other queries
  if (!hasActiveSubscription || hasTeamSubscriptionError) {
    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Customer Insights & Segmentation</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Analyze your customer demographics and behavior patterns
            {activeTeam?.id && (
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                Team: {activeTeam.name}
              </span>
            )}
          </p>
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
                    ? `The team "${activeTeam.name}" doesn't have an active subscription. Subscribe to a plan to access customer insights and analytics.`
                    : "Subscribe to a plan to access customer insights and analytics."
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

  if (finalStatsLoading || finalSegmentsLoading || finalCustomersLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Customer Insights & Segmentation</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Analyze your customer demographics and behavior patterns
          </p>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[0,1,2,3].map((i) => (
            <div key={i} className="h-28 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
          ))}
        </div>

        {/* Charts Section Skeleton */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-6 w-64 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-9 w-24 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
            <div className="h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Customer Insights & Segmentation</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Analyze your customer demographics and behavior patterns
          {activeTeam?.id && (
            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              Team: {activeTeam.name}
            </span>
          )}
        </p>
      </div>

      {/* Interactive Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          className="cursor-pointer transform transition-transform hover:scale-105"
          onClick={() => setIsDetailModalOpen(true)}
        >
          <StatCard
            title="Total Customers"
            value={finalStats?.totalCustomers?.toString() || "0"}
            icon={Users}
          />
        </div>
        <div
          className="cursor-pointer transform transition-transform hover:scale-105"
          onClick={() => setIsDetailModalOpen(true)}
        >
          <StatCard
            title="Active Users"
            value={finalStats?.activeCustomers?.toString() || "0"}
            icon={UserCheck}
          />
        </div>
        <div
          className="cursor-pointer transform transition-transform hover:scale-105"
          onClick={() => setIsDetailModalOpen(true)}
        >
          <StatCard
            title="Avg Session Duration"
            value={finalStats?.avgSessionDuration ? formatDuration(finalStats.avgSessionDuration) : "0m 0s"}
            icon={Clock}
          />
        </div>
        <div
          className="cursor-pointer transform transition-transform hover:scale-105"
          onClick={() => setIsDetailModalOpen(true)}
        >
          <StatCard
            title="Return Rate"
            value={`${finalStats?.returnRate || 0}%`}
            icon={TrendingUp}
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Customer Demographics & Analytics
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsDetailModalOpen(true)}
            className="flex items-center gap-2"
          >
            <Info className="h-4 w-4" />
            View Details
          </Button>
        </div>
        {finalAllCustomers && finalAllCustomers.length > 0 ? (
          <CustomerCharts customers={finalAllCustomers} />
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BarChart3 className="h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">
                No Customer Data Available
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-center max-w-md">
                Customer demographics and analytics will appear here once you have customer data in your system.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Interactive Customer Segments - Hidden for now */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Detailed Customer Segmentation
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDetailModalOpen(true)}
              className="flex items-center gap-2"
            >
              <Info className="h-4 w-4" />
              View All Details
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {segments && segments.length > 0 ? (
              segments.map((segment, index) => (
                <div
                  key={index}
                  className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                  onClick={() => handleSegmentClick(segment.title)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-blue-800 dark:text-blue-200 flex items-center gap-2">
                        {segment.title}
                        <Badge variant="secondary" className="text-xs">
                          Click for details
                        </Badge>
                      </h4>
                      <p className="text-blue-600 dark:text-blue-300 text-sm mt-1">
                        {segment.count} • {segment.desc}
                      </p>
                    </div>
                    <div className="text-end">
                      <div className="text-sm text-blue-600 dark:text-blue-400">
                        {getSegmentCustomers(segment.title).length} customers
                      </div>
                      <div className="text-xs text-blue-500 dark:text-blue-300">
                        Click to explore
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No customer segments found.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card> */}

      {/* Customer Detail Modal */}
      <CustomerDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        stats={finalStats}
        customers={finalAllCustomers}
      />

      {/* Segment Detail Modal */}
      <SegmentDetailModal
        isOpen={isSegmentModalOpen}
        onClose={() => setIsSegmentModalOpen(false)}
        segmentName={selectedSegment}
        customers={getSegmentCustomers(selectedSegment)}
      />
    </div>
  )
}
