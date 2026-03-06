"use client"

import { useState } from "react"
import { Plus, Zap, Info, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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

interface AddFeatureGroupModalProps {
  currentFeatureGroups: string[]
  onAddFeatureGroup: (featureGroupKey: string) => void
  trigger?: React.ReactNode
  teamId?: string // Support team-based subscriptions
}

export default function AddFeatureGroupModal({ 
  currentFeatureGroups, 
  onAddFeatureGroup, 
  trigger,
  teamId 
}: AddFeatureGroupModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedFeatureGroup, setSelectedFeatureGroup] = useState('')
  const [adding, setAdding] = useState(false)

  // Get all available feature groups
  const { data: allFeatureGroups, isLoading } = api.service.getService.useQuery()
  
  // Add feature group mutation
  const addFeatureGroupMutation = api.service.addFeatureGroupToCustomPlan.useMutation()

  // Filter out feature groups that user already has
  const availableFeatureGroups = (allFeatureGroups || []).filter(
    (group: FeatureGroup) => !currentFeatureGroups.includes(group.key) && group.key && group.key.trim() !== ''
  )

  const selectedGroupData = selectedFeatureGroup && selectedFeatureGroup !== 'loading' && selectedFeatureGroup !== 'no-groups' 
    ? availableFeatureGroups.find((group: FeatureGroup) => group.key === selectedFeatureGroup)
    : undefined

  const handleAddFeatureGroup = async () => {
    if (!selectedFeatureGroup || selectedFeatureGroup === 'loading' || selectedFeatureGroup === 'no-groups') {
      toast.error('Please select a feature group to add')
      return
    }

    setAdding(true)
    try {
      // Call the API mutation to add the feature group
      await addFeatureGroupMutation.mutateAsync({ 
        featureGroupKey: selectedFeatureGroup,
        teamId: teamId // Pass teamId if available
      })
      
      // Call the callback function to update local state
      onAddFeatureGroup(selectedFeatureGroup)
      
      const subscriptionType = teamId ? 'team' : 'your';
      toast.success(`${selectedGroupData?.name} added to ${subscriptionType} plan!`)
      setIsOpen(false)
      setSelectedFeatureGroup('')
    } catch (error: any) {
      toast.error(error.message || 'Failed to add feature group. Please try again.')
    } finally {
      setAdding(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Feature Group
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-500" />
            Add Feature Group to Plan
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-blue-700">
              <Info className="h-4 w-4" />
              <span className="font-medium">Plan Management</span>
            </div>
            <p className="text-xs text-blue-600 mt-1">
              Add new feature groups to your plan. Each group comes with 100 requests per month by default.
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <Label htmlFor="featureGroup">Select Feature Group</Label>
              <Select value={selectedFeatureGroup} onValueChange={setSelectedFeatureGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a feature group to add" />
                </SelectTrigger>
                <SelectContent>
                  {isLoading ? (
                    <SelectItem value="loading" disabled>
                      Loading feature groups...
                    </SelectItem>
                  ) : availableFeatureGroups.length === 0 ? (
                    <SelectItem value="no-groups" disabled>
                      No available feature groups
                    </SelectItem>
                  ) : (
                    availableFeatureGroups.map((group: FeatureGroup) => (
                      <SelectItem key={group.key} value={group.key}>
                        <div className="flex flex-col">
                          <span className="font-medium">{group.name}</span>
                          <span className="text-xs text-gray-500">
                            ${group.price}/month • 100 requests
                          </span>
                        </div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            {selectedGroupData && selectedFeatureGroup !== 'loading' && selectedFeatureGroup !== 'no-groups' && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{selectedGroupData.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    ${selectedGroupData.price}/month
                  </Badge>
                </div>
                {selectedGroupData.description && (
                  <p className="text-xs text-gray-600 mt-1">
                    {selectedGroupData.description}
                  </p>
                )}
                <div className="mt-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Check className="h-3 w-3 text-green-500" />
                    <span>100 requests per month included</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Check className="h-3 w-3 text-green-500" />
                    <span>Add-on tokens available</span>
                  </div>
                </div>
              </div>
            )}

            {availableFeatureGroups.length > 0 && (
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Available Groups:</span>
                  <span className="text-sm text-green-600 font-medium">
                    {availableFeatureGroups.length} groups
                  </span>
                </div>
                <p className="text-xs text-green-600 mt-1">
                  You can add multiple feature groups to create your perfect custom plan.
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={handleAddFeatureGroup}
              disabled={!selectedFeatureGroup || selectedFeatureGroup === 'loading' || selectedFeatureGroup === 'no-groups' || adding}
              className="flex-1"
            >
              {adding ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Plan
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              disabled={adding}
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 