'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useState, useEffect } from "react"

interface DialogTechnologyProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  FormData: {
    name: string
    isAvailable: boolean
  }
  setNewPlan: (data: any) => void
  onCreate: () => void
  onCancel: () => void
}

export default function DialogTechnology({
  isOpen,
  onOpenChange,
  FormData,
  setNewPlan,
  onCreate,
  onCancel
}: DialogTechnologyProps) {
  const [formData, setFormData] = useState(FormData)

  useEffect(() => {
    setFormData(FormData)
  }, [FormData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setNewPlan(formData)
    onCreate()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Technology</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Technology Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter technology name"
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="isAvailable"
              checked={formData.isAvailable}
              onCheckedChange={(checked) => setFormData({ ...formData, isAvailable: checked })}
            />
            <Label htmlFor="isAvailable">Available</Label>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Create Technology
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
