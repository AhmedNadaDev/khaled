import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ApexChart } from "@/components/ui/apex-chart"

interface InsightsChartsProps {
  technologyDistribution: Array<{
    name: string
    value: number
  }>
  usageTrends: Array<{
    date: string
    totalUsage: number
    uniqueUsers: number
  }>
}

export function TechnologyDistributionChart({ technologyDistribution }: { technologyDistribution: InsightsChartsProps['technologyDistribution'] }) {
  const options = {
    chart: {
      type: 'pie' as const,
      height: 350,
    },
    labels: technologyDistribution.map(d => d.name),
    colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
    legend: {
      position: 'bottom' as const,
    },
    tooltip: {
      y: {
        formatter: function(value: number) {
          return value.toLocaleString() + ' usage';
        },
      },
    },
  }

  const series = technologyDistribution.map(d => d.value)

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800 dark:text-gray-200">Technology Usage Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        {technologyDistribution.length > 0 ? (
          <ApexChart
            options={options}
            series={series}
            type="pie"
            height={350}
          />
        ) : (
          <div className="h-[350px] flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">No technology usage data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function UsageTrendsChart({ usageTrends }: { usageTrends: InsightsChartsProps['usageTrends'] }) {
  const options = {
    chart: {
      type: 'line' as const,
      height: 350,
      toolbar: {
        show: false,
      },
    },
    colors: ['#3B82F6', '#10B981'],
    series: [
      {
        name: 'Total Usage',
        data: usageTrends.map(d => d.totalUsage),
      },
      {
        name: 'Unique Users',
        data: usageTrends.map(d => d.uniqueUsers),
      },
    ],
    xaxis: {
      categories: usageTrends.map(d => d.date),
      labels: {
        rotate: -45,
        rotateAlways: false,
      },
    },
    yaxis: {
      title: {
        text: 'Usage Count',
      },
    },
    legend: {
      position: 'top' as const,
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
  }

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800 dark:text-gray-200">Usage Trends Over Time (Last 30 Days)</CardTitle>
      </CardHeader>
      <CardContent>
        {usageTrends.length > 0 ? (
          <ApexChart
            options={options}
            series={options.series}
            type="line"
            height={350}
          />
        ) : (
          <div className="h-[350px] flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">No usage trends data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
