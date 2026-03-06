"use client"

import dynamic from 'next/dynamic'
import { type ApexOptions } from 'apexcharts'

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface ApexChartProps {
  options: ApexOptions
  series: ApexOptions['series']
  type?: 'line' | 'area' | 'bar' | 'pie' | 'donut' | 'radialBar' | 'scatter' | 'bubble' | 'heatmap' | 'candlestick' | 'boxPlot' | 'radar' | 'polarArea' | 'rangeBar' | 'rangeArea' | 'treemap'
  height?: number | string
  width?: number | string
}

export function ApexChart({ options, series, type = 'line', height = 350, width = '100%' }: ApexChartProps) {
  return (
    <Chart
      options={options}
      series={series}
      type={type}
      height={height}
      width={width}
    />
  )
}

// Predefined chart options for common use cases
export const chartOptions = {
  // Line chart options
  line: (title: string, colors: string[] = ['#3B82F6']): ApexOptions => ({
    chart: {
      type: 'line',
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    title: {
      text: title,
      align: 'left',
      style: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#374151',
      },
    },
    colors: colors,
    stroke: {
      curve: 'smooth',
      width: 3,
    },
    grid: {
      borderColor: '#E5E7EB',
      strokeDashArray: 5,
    },
    xaxis: {
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    yaxis: [
      {
        labels: {
          style: {
            colors: '#6B7280',
          },
        },
      },
    ],
    tooltip: {
      theme: 'light',
      shared: true,
      intersect: false,
      custom: undefined,
    },
  }),

  // Bar chart options
  bar: (title: string, colors: string[] = ['#3B82F6']): ApexOptions => ({
    chart: {
      type: 'bar',
      toolbar: {
        show: false,
      },
    },
    title: {
      text: title,
      align: 'left',
      style: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#374151',
      },
    },
    colors: colors,
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
        columnWidth: '70%',
      },
    },
    grid: {
      borderColor: '#E5E7EB',
      strokeDashArray: 5,
    },
    xaxis: {
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    tooltip: {
      theme: 'light',
      y: {
        formatter: (value: number) => value.toLocaleString(),
      },
    },
  }),

  // Pie chart options
  pie: (title: string, colors: string[] = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']): ApexOptions => ({
    chart: {
      type: 'pie',
      toolbar: {
        show: false,
      },
    },
    title: {
      text: title,
      align: 'left',
      style: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#374151',
      },
    },
    colors: colors,
    labels: [],
    legend: {
      position: 'bottom',
      labels: {
        colors: '#6B7280',
      },
    },
    plotOptions: {
      pie: {
        dataLabels: {
          offset: -5,
        },
      },
    },
    tooltip: {
      theme: 'light',
    },
  }),

  // Area chart options
  area: (title: string, colors: string[] = ['#3B82F6']): ApexOptions => ({
    chart: {
      type: 'area',
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    title: {
      text: title,
      align: 'left',
      style: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#374151',
      },
    },
    colors: colors,
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 90, 100],
      },
    },
    grid: {
      borderColor: '#E5E7EB',
      strokeDashArray: 5,
    },
    xaxis: {
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    tooltip: {
      theme: 'light',
      y: {
        formatter: (value: number) => value.toLocaleString(),
      },
    },
  }),
}
