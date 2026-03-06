"use client";

import { StatCard } from "@/components/stat-card";
// import {
//   ChartCard,
//   TechnologyUsageChart,
//   ConversionChart,
// } from "@/components/ChartCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Activity,
  TrendingUp,
  DollarSign,
  Calendar,
  Download,
} from "lucide-react";
import { api } from "@/trpc/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { format } from "date-fns";
import { type DateRange } from "react-day-picker";

export default function AdminAnalytics() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 0, 1), // Start of current year (Year to Date)
    to: new Date(), // Today
  });

  const { data: analyticsData, isLoading, error, refetch } = api.admin.getAdminAnalytics.useQuery({
    dateRange: dateRange
  });

  // Refresh data when date range changes
  const handleDateRangeChange = (newDateRange: DateRange | undefined) => {
    setDateRange(newDateRange);
    // Data akan auto-refresh karena query key berubah
  };

  // Format number untuk display
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Export report function
  const handleExportReport = () => {
    if (!analyticsData) return;

    const reportData = {
      reportDate: new Date().toISOString(),
      dateRange: {
        from: dateRange?.from?.toISOString(),
        to: dateRange?.to?.toISOString()
      },
      platformStats: analyticsData.platformStats,
      topTechnologies: analyticsData.topTechnologies,
      brandPerformance: analyticsData.brandPerformance,
      usagePatterns: analyticsData.usagePatterns
    };

    // Convert to CSV
    const csvContent = convertToCSV(reportData);
    
    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `admin-analytics-${format(new Date(), 'yyyy-MM-dd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Convert data to CSV format
  const convertToCSV = (data: any) => {
    const csvRows = [];
    
    // Platform Stats
    csvRows.push(['Platform Statistics']);
    csvRows.push(['Metric', 'Value']);
    csvRows.push(['Total API Calls', data.platformStats.totalApiCalls]);
    csvRows.push(['Active Brands', data.platformStats.activeBrands]);
    csvRows.push(['Monthly Revenue', formatCurrency(data.platformStats.monthlyRevenue)]);
    csvRows.push(['Platform Uptime', `${data.platformStats.platformUptime.toFixed(1)}%`]);
    csvRows.push([]);
    
    // Top Technologies
    csvRows.push(['Top Performing Technologies']);
    csvRows.push(['Technology', 'Usage Count']);
    data.topTechnologies.forEach((tech: any) => {
      csvRows.push([tech.name, tech.usage]);
    });
    csvRows.push([]);
    
    // Brand Performance
    csvRows.push(['Brand Performance (Top Revenue)']);
    csvRows.push(['Brand', 'Revenue']);
    data.brandPerformance.forEach((brand: any) => {
      csvRows.push([brand.name, formatCurrency(brand.revenue)]);
    });
    csvRows.push([]);
    
    // Usage Patterns
    csvRows.push(['Usage Patterns']);
    csvRows.push(['Metric', 'Value']);
    csvRows.push(['Peak Hours', data.usagePatterns.peakHours]);
    csvRows.push(['Mobile Usage', `${data.usagePatterns.mobileUsage}%`]);
    csvRows.push(['API Success Rate', `${data.usagePatterns.apiSuccessRate.toFixed(1)}%`]);
    
    return csvRows.map(row => row.join(',')).join('\n');
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Platform Analytics
            </h1>
            <p className="text-gray-600 mt-2">
              Comprehensive analytics across all brands and technologies
            </p>
          </div>
        </div>
        <div className="text-center py-12">
          <p className="text-red-600">Error loading analytics data: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Platform Analytics
          </h1>
          <p className="text-gray-600 mt-2">
            Comprehensive analytics across all brands and technologies
          </p>

        </div>
        <div className="flex items-end gap-6">
          <div className="flex items-end gap-6">
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-2">From</label>
              <input
                type="date"
                value={dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : ''}
                onChange={(e) => {
                  const newDate = e.target.value ? new Date(e.target.value) : undefined;
                  handleDateRangeChange({
                    from: newDate,
                    to: dateRange?.to
                  });
                }}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-2">To</label>
              <input
                type="date"
                value={dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : ''}
                onChange={(e) => {
                  const newDate = e.target.value ? new Date(e.target.value) : undefined;
                  handleDateRangeChange({
                    from: dateRange?.from,
                    to: newDate
                  });
                }}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <Button 
            className="bg-purple-600 hover:bg-purple-700 h-10 px-6"
            onClick={() => handleExportReport()}
            disabled={isLoading || !analyticsData}
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Platform Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading ? (
          <>
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </>
        ) : (
          <>
            <StatCard
              title="Total API Calls"
              value={formatNumber(analyticsData?.platformStats.totalApiCalls || 0)}
              icon={Activity}
              color="blue"
            />
            <StatCard
              title="Active Brands"
              value={analyticsData?.platformStats.activeBrands?.toString() || "0"}
              icon={Users}
              color="green"
            />
            <StatCard
              title="Monthly Revenue"
              value={formatCurrency(analyticsData?.platformStats.monthlyRevenue || 0)}
              icon={DollarSign}
              color="purple"
            />
            <StatCard
              title="Platform Uptime"
              value={`${analyticsData?.platformStats.platformUptime?.toFixed(1) || "0"}%`}
              icon={TrendingUp}
              color="orange"
            />
          </>
        )}
      </div>

      {/* Technology Performance */}
      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Technology Usage Distribution">
          <TechnologyUsageChart />
        </ChartCard>

        <ChartCard title="Revenue Growth Trends">
          <ConversionChart />
        </ChartCard>
      </div> */}

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                {analyticsData?.topTechnologies?.map((tech, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{tech.name}</span>
                    <span className="text-sm text-gray-600">{formatNumber(tech.usage)} uses</span>
                  </div>
                )) || (
                  <div className="text-center text-gray-500 py-4">
                    No technology data available
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Brand Performance</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                {analyticsData?.brandPerformance?.map((brand, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{brand.name}</span>
                    <span className="text-sm text-green-600">
                      {formatCurrency(brand.revenue || 0)}
                    </span>
                  </div>
                )) || (
                  <div className="text-center text-gray-500 py-4">
                    No brand data available
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Usage Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Peak Hours</span>
                    <span className="text-sm text-gray-600">{analyticsData?.usagePatterns?.peakHours || "N/A"}</span>
                  </div>
                  {/* Hapus progress bar untuk Peak Hours karena ini adalah informasi tekstual, bukan persentase */}
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Mobile Usage</span>
                    <span className="text-sm text-gray-600">{analyticsData?.usagePatterns?.mobileUsage || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${analyticsData?.usagePatterns?.mobileUsage || 0}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">API Success Rate</span>
                    <span className="text-sm text-gray-600">{analyticsData?.usagePatterns?.apiSuccessRate?.toFixed(1) || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${analyticsData?.usagePatterns?.apiSuccessRate || 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}