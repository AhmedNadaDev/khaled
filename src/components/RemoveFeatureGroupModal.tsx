"use client"

import { useState } from "react"
import { Trash2, AlertTriangle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { api } from "@/trpc/react"
import { toast } from "sonner"

interface FeatureGroup {
  id: string
  name: string
  key: string
  price: number
  description?: string
}

interface RemoveFeatureGroupModalProps {
  featureGroupKey: string
  featureGroupName: string
  featureGroupPrice: number
  onRemoveFeatureGroup: (featureGroupKey: string) => void
  trigger?: React.ReactNode
}

export default function RemoveFeatureGroupModal({ 
  featureGroupKey,
  featureGroupName,
  featureGroupPrice,
  onRemoveFeatureGroup, 
  trigger 
}: RemoveFeatureGroupModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [removing, setRemoving] = useState(false)

  const handleRemoveFeatureGroup = async () => {
    setRemoving(true)
    try {
      // Call the callback function to remove the feature group
      onRemoveFeatureGroup(featureGroupKey)
      
      toast.success(`${featureGroupName} removed from your plan!`)
      setIsOpen(false)
    } catch (error) {
      toast.error('Failed to remove feature group. Please try again.')
    } finally {
      setRemoving(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50">
            <Trash2 className="h-4 w-4" />
            Remove
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-red-500" />
            Remove Feature Group
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-3 bg-red-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-red-700">
              <AlertTriangle className="h-4 w-4" />
              <span className="font-medium">Warning</span>
            </div>
            <p className="text-xs text-red-600 mt-1">
              Removing this feature group will immediately disable access to its features. This action cannot be undone.
            </p>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{featureGroupName}</span>
              <Badge variant="secondary" className="text-xs">
                ${featureGroupPrice}/month
              </Badge>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Feature Group Key: {featureGroupKey}
            </p>
          </div>

          <div className="p-3 bg-yellow-50 rounded-lg">
            <div className="text-sm text-yellow-800">
              <p className="font-medium mb-1">What happens when you remove this feature group:</p>
              <ul className="text-xs space-y-1">
                <li>• Access to all features in this group will be disabled</li>
                <li>• Any unused requests will be lost</li>
                <li>• Your monthly cost will be reduced by ${featureGroupPrice}</li>
                <li>• You can re-add this group later if needed</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={handleRemoveFeatureGroup}
              disabled={removing}
              variant="destructive"
              className="flex-1"
            >
              {removing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Removing...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove from Plan
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              disabled={removing}
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 