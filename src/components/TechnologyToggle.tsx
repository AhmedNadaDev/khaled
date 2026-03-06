
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

interface TechnologyToggleProps {
  title: string
  description: string
  enabled: boolean
  onToggle: (enabled: boolean) => void
  children?: React.ReactNode
}

export function TechnologyToggle({ title, description, enabled, onToggle, children }: TechnologyToggleProps) {
  return (
    <Card className="mb-4 bg-white dark:bg-gray-900 ">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-medium dark:text-amber-50">{title}</CardTitle>
            <p className="text-sm text-gray-600 mt-1 dark:text-amber-50">{description}</p>
          </div>
          <Switch
            checked={enabled}
            onCheckedChange={onToggle}
          />
        </div>
      </CardHeader>
      {enabled && children && (
        <CardContent className="pt-0">
          {children}
        </CardContent>
      )}
    </Card>
  )
}
