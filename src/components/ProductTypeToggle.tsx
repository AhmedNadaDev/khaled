
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"

interface ProductTypeToggleProps {
  name: string
  enabled: boolean
  onToggle: (enabled: boolean) => void
  popular?: boolean
}

export function ProductTypeToggle({ name, enabled, onToggle, popular }: ProductTypeToggleProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg dark:bg-card">
      <div className="flex items-center gap-2">
        <span className="font-medium text-gray-700 dark:text-amber-100">{name}</span>
        {popular && <Badge variant="secondary" className="text-xs">Popular</Badge>}
      </div>
      <Switch
        checked={enabled}
        onCheckedChange={onToggle}
      />
    </div>
  )
}
