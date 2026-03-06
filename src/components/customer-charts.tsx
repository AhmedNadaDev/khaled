"use client"

import dynamic from "next/dynamic"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Import ApexCharts dynamically to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false })

interface CustomerChartsProps {
  customers: Array<{
    gender: string
    location: string
    age: number
    totalSessions: number
    totalTryOns: number
    totalPurchases: number
    conversionRate: number
    segment: string
  }>
}

export function CustomerCharts({ customers }: CustomerChartsProps) {
  // Gender distribution
  const genderData = customers.reduce((acc, customer) => {
    acc[customer.gender] = (acc[customer.gender] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const genderChartOptions = {
    chart: {
      type: 'pie' as const,
    },
    labels: Object.keys(genderData),
    colors: ['#3B82F6', '#EC4899'],
    legend: {
      position: 'bottom' as const,
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toFixed(1) + '%'
      }
    }
  }

  const genderChartSeries = Object.values(genderData)

  // Location distribution (top 5)
  const locationData = customers.reduce((acc, customer) => {
    const city = customer.location.split(',')[0].trim()
    acc[city] = (acc[city] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const topLocations = Object.entries(locationData)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)

  const locationChartOptions = {
    chart: {
      type: 'bar' as const,
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 4,
      }
    },
    colors: ['#10B981'],
    dataLabels: {
      enabled: true,
    },
    xaxis: {
      categories: topLocations.map(([city]) => city),
    }
  }

  const locationChartSeries = [{
    name: 'Customers',
    data: topLocations.map(([, count]) => count)
  }]

  // Age distribution
  const ageRanges = {
    '18-25': 0,
    '26-35': 0,
    '36-45': 0,
    '46+': 0
  }

  customers.forEach(customer => {
    if (customer.age >= 18 && customer.age <= 25) ageRanges['18-25']++
    else if (customer.age >= 26 && customer.age <= 35) ageRanges['26-35']++
    else if (customer.age >= 36 && customer.age <= 45) ageRanges['36-45']++
    else ageRanges['46+']++
  })

  const ageChartOptions = {
    chart: {
      type: 'donut' as const,
    },
    labels: Object.keys(ageRanges),
    colors: ['#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'],
    legend: {
      position: 'bottom' as const,
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toFixed(1) + '%'
      }
    }
  }

  const ageChartSeries = Object.values(ageRanges)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Gender Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Gender Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <Chart
            options={genderChartOptions}
            series={genderChartSeries}
            type="pie"
            height={250}
          />
        </CardContent>
      </Card>

      {/* Top Locations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Top Customer Locations</CardTitle>
        </CardHeader>
        <CardContent>
          <Chart
            options={locationChartOptions}
            series={locationChartSeries}
            type="bar"
            height={250}
          />
        </CardContent>
      </Card>

      {/* Age Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Age Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <Chart
            options={ageChartOptions}
            series={ageChartSeries}
            type="donut"
            height={250}
          />
        </CardContent>
      </Card>
    </div>
  )
}
