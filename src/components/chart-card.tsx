import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ChartCardProps {
  title: string
  children?: React.ReactNode
}

export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800 dark:text-gray-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {children || (
          <div className="h-[300px] flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">Chart placeholder - Connect your data source</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
