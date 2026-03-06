
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ColorPickerProps {
  onColorChange: (color: string) => void
  currentColor: string
}

const colorOptions = [
  { name: 'Blue', value: 'blue', hex: '#3B82F6' },
  { name: 'Purple', value: 'purple', hex: '#8B5CF6' },
  { name: 'Green', value: 'green', hex: '#10B981' },
  { name: 'Orange', value: 'orange', hex: '#F59E0B' },
  { name: 'Red', value: 'red', hex: '#EF4444' },
]

export function ColorPicker({ onColorChange, currentColor }: ColorPickerProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Brand Color</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-3">
          {colorOptions.map((color) => (
            <Button
              key={color.value}
              variant={currentColor === color.value ? "default" : "outline"}
              className={`h-12 w-12 p-0 ${currentColor === color.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
              style={{ backgroundColor: color.hex }}
              onClick={() => onColorChange(color.value)}
              title={color.name}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
