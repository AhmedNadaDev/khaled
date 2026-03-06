import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  color?: string
}

export function StatCard({ title, value, icon: Icon, color = "blue" }: StatCardProps) {
  const getColorClasses = (color: string) => {
    switch (color) {
      case "purple":
        return "bg-purple-500 text-white"
      case "green":
        return "bg-green-500 text-white"
      case "orange":
        return "bg-orange-500 text-white"
      case "red":
        return "bg-red-500 text-white"
      case "blue":
      default:
        return "bg-blue-500 text-white"
    }
  }

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</CardTitle>
        <div className={`p-2 rounded-lg ${getColorClasses(color)}`}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-800 dark:text-gray-200">{value}</div>
      </CardContent>
    </Card>
  )
}
