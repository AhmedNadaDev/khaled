"use client"

import { ApexChart, chartOptions } from "@/components/ui/apex-chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

interface DashboardChartsProps {
  pieChartData: Array<{ name: string; value: number; color: string }>
  lineChartData: Array<{ 
    date: string; 
    totalUsers?: number;
    totalBuyers?: number;
    totalUsage?: number;
  }>
  barChartData: Array<{ name: string; usage: number; group: string; color: string }>
}

export function TechnologyUsageChart({ pieChartData }: { pieChartData: DashboardChartsProps['pieChartData'] }) {
  const total = pieChartData.reduce((sum, item) => sum + item.value, 0);
  
  const options = chartOptions.pie(
    "Technology Usage Distribution",
    pieChartData.map(d => d.color)
  )

  const series = pieChartData.map(d => d.value)

  const finalOptions = {
    ...options,
    labels: pieChartData.map(d => d.name),
    tooltip: {
      ...options.tooltip,
      y: {
        formatter: (value: number) => {
          const percentage = total > 0 ? ((value / total) * 100) : 0;
          return `${value.toLocaleString()} (${percentage.toFixed(1)}%)`;
        },
      },
    },
  }

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800 dark:text-gray-200">Technology Usage Analytics</CardTitle>
      </CardHeader>
      <CardContent>
        {pieChartData.length > 0 ? (
          <ApexChart
            options={finalOptions}
            series={series}
            type="pie"
            height={350}
          />
        ) : (
          <div className="h-[350px] flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">No usage data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function UsageTrendsChart({ lineChartData }: { lineChartData: DashboardChartsProps['lineChartData'] }) {
  const options = chartOptions.line(
    "User & Buyer Trends (Last 7 Days)",
    ['#3B82F6', '#F59E0B']
  )

  // Check if we have real data with users and buyers
  const hasRealData = lineChartData.length > 0 && lineChartData[0].totalUsers !== undefined;

  const series = [
    {
      name: 'Total Users',
      data: lineChartData.map(d => d.totalUsers || 0),
    },
    {
      name: 'Total Buyers',
      data: lineChartData.map(d => d.totalBuyers || 0),
    }
  ]

  const finalOptions = {
    ...options,
    xaxis: {
      ...options.xaxis,
      categories: lineChartData.map(d => d.date),
      labels: {
        ...options.xaxis?.labels,
        rotate: -45,
        rotateAlways: false,
        maxHeight: 60,
      },
    },
    yaxis: {
      title: {
        text: 'Users & Buyers',
      },
      labels: {
        formatter: (value: number) => value.toLocaleString(),
      },
    },
    tooltip: {
      ...options.tooltip,
      shared: true,
      intersect: false,
      custom: function({ series, seriesIndex, dataPointIndex, w }) {
        const users = series[0][dataPointIndex];
        const buyers = series[1][dataPointIndex];
        const conversionRate = users > 0 ? ((buyers / users) * 100) : 0;
        
        return `
          <div class="apexcharts-tooltip-box">
            <div class="apexcharts-tooltip-title">${w.globals.labels[dataPointIndex]}</div>
            <div class="apexcharts-tooltip-y-group">
              <span class="apexcharts-tooltip-label">Total Users:</span>
              <span class="apexcharts-tooltip-value">${users.toLocaleString()}</span>
            </div>
            <div class="apexcharts-tooltip-y-group">
              <span class="apexcharts-tooltip-label">Total Buyers:</span>
              <span class="apexcharts-tooltip-value">${buyers.toLocaleString()}</span>
            </div>
            <div class="apexcharts-tooltip-y-group">
              <span class="apexcharts-tooltip-label">Conversion Rate:</span>
              <span class="apexcharts-tooltip-value">${conversionRate.toFixed(2)}%</span>
            </div>
          </div>
        `;
      },
    },
    legend: {
      position: 'top',
      horizontalAlign: 'left',
    },
  }

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800 dark:text-gray-200">User & Buyer Trends</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-400">
          CR = (Total Buyers / Total Users) × 100%
        </CardDescription>
      </CardHeader>
      <CardContent>
        {lineChartData.length > 0 ? (
          <ApexChart
            options={finalOptions}
            series={series}
            type="line"
            height={400}
          />
        ) : (
          <div className="h-[400px] flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">No user & buyer data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function MostUsedFeaturesChart({ barChartData }: { barChartData: DashboardChartsProps['barChartData'] }) {
  const options = chartOptions.bar(
    "Most Used Features",
    ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
  )

  const series = [
    {
      name: 'Usage Count',
      data: barChartData.map(d => d.usage),
    },
  ]

  const finalOptions = {
    ...options,
    xaxis: {
      ...options.xaxis,
      categories: barChartData.map(d => d.name),
      labels: {
        style: {
          fontSize: '12px',
        },
        rotate: -45,
        rotateAlways: false,
      },
    },
    tooltip: {
      ...options.tooltip,
      custom: function({ series, seriesIndex, dataPointIndex, w }) {
        const feature = barChartData[dataPointIndex];
        return `
          <div class="apexcharts-tooltip-box">
            <div class="apexcharts-tooltip-y-group">
              <span class="apexcharts-tooltip-label">Feature:</span>
              <span class="apexcharts-tooltip-value">${feature.name}</span>
            </div>
            <div class="apexcharts-tooltip-y-group">
              <span class="apexcharts-tooltip-label">Usage:</span>
              <span class="apexcharts-tooltip-value">${feature.usage.toLocaleString()}</span>
            </div>
            <div class="apexcharts-tooltip-y-group">
              <span class="apexcharts-tooltip-label">Percentage:</span>
              <span class="apexcharts-tooltip-value">${feature.percentage}%</span>
            </div>
          </div>
        `;
      },
    },
  }

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800 dark:text-gray-200">Most Used Features</CardTitle>
      </CardHeader>
      <CardContent>
        {barChartData.length > 0 ? (
          <ApexChart
            options={finalOptions}
            series={series}
            type="bar"
            height={350}
          />
        ) : (
          <div className="h-[350px] flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">No feature usage data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardCharts({ pieChartData, lineChartData, barChartData }: DashboardChartsProps) {
  return (
    <div className="space-y-6">
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TechnologyUsageChart pieChartData={pieChartData} />
        <UsageTrendsChart lineChartData={lineChartData} />
      </div>

      {/* Most Used Features Chart */}
      <MostUsedFeaturesChart barChartData={barChartData} />
    </div>
  )
}
