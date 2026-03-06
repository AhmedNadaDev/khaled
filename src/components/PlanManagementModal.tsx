"use client"
import { useState, useEffect } from "react"
import { Plus, Trash2, Settings, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/trpc/react"
import { toast } from "sonner"
import AddFeatureGroupModal from "./AddFeatureGroupModal"
import RemoveFeatureGroupModal from "./RemoveFeatureGroupModal"

interface FeatureGroup {
  id: string
  name: string
  key: string
  price: number
  description?: string
}

interface PlanManagementModalProps {
  currentFeatureGroups: string[]
  onRefresh: () => void
  trigger?: React.ReactNode
  teamId?: string // Support team-based subscriptions
}

export default function PlanManagementModal({
  currentFeatureGroups,
  onRefresh,
  trigger,
  teamId
}: PlanManagementModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [planFeatureGroups, setPlanFeatureGroups] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Get all feature groups for add/remove functionality
  const { data: allFeatureGroups, isLoading } = api.service.getService.useQuery()

  // Initialize plan feature groups
  useEffect(() => {
    setPlanFeatureGroups(currentFeatureGroups)
  }, [currentFeatureGroups])

  // API mutations
  const addFeatureGroupMutation = api.service.addFeatureGroupToCustomPlan.useMutation()
  const removeFeatureGroupMutation = api.service.removeFeatureGroupFromCustomPlan.useMutation()

  const handleAddFeatureGroup = async (featureGroupKey: string) => {
    try {
      await addFeatureGroupMutation.mutateAsync({ 
        featureGroupKey,
        teamId: teamId // Pass teamId if available
      })
      
      // Update local state
      setPlanFeatureGroups(prev => [...prev, featureGroupKey])
      
      // Refresh data after adding
      await refreshData()
      
      const subscriptionType = teamId ? 'team' : 'your';
      toast.success(`Feature group added to ${subscriptionType} plan!`)
    } catch (error: any) {
      toast.error(error.message || 'Failed to add feature group. Please try again.')
    }
  }

  const handleRemoveFeatureGroup = async (featureGroupKey: string) => {
    try {
      await removeFeatureGroupMutation.mutateAsync({ 
        featureGroupKey,
        teamId: teamId // Pass teamId if available
      })
      
      // Update local state
      setPlanFeatureGroups(prev => prev.filter(key => key !== featureGroupKey))
      
      // Refresh data after removing
      await refreshData()
      
      const subscriptionType = teamId ? 'team' : 'your';
      toast.success(`Feature group removed from ${subscriptionType} plan!`)
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove feature group. Please try again.')
    }
  }

  const refreshData = async () => {
    setIsRefreshing(true)
    try {
      onRefresh()
      toast.success('Data refreshed successfully!')
    } catch (error) {
      toast.error('Failed to refresh data')
    } finally {
      setIsRefreshing(false)
    }
  }

  const getGroupData = (groupKey: string) => {
    return allFeatureGroups?.find((group: FeatureGroup) => group.key === groupKey)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            Manage Plan
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-500" />
              Plan Management
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={refreshData}
              disabled={isRefreshing}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Feature Groups */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Current Feature Groups</h3>
              <Badge variant="secondary">
                {planFeatureGroups.length} groups
              </Badge>
            </div>

            {planFeatureGroups.length === 0 ? (
              <Card className="border-dashed border-2 border-gray-200 bg-gray-50">
                <CardContent className="p-6 text-center">
                  <p className="text-gray-500 mb-4">No feature groups in your plan yet.</p>
                  <p className="text-sm text-gray-400">Add your first feature group to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {planFeatureGroups.map((groupKey, index) => {
                  const groupData = getGroupData(groupKey)
                  return (
                    <Card key={groupKey} className="relative">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm truncate">
                              {groupData?.name || groupKey}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                              ${groupData?.price || 0}/month • 100 requests
                            </p>
                          </div>
                          <div className="flex items-center gap-2 ml-2">
                            <Badge variant="secondary" className="text-xs">
                              ${groupData?.price || 0}
                            </Badge>
                            <RemoveFeatureGroupModal
                              featureGroupKey={groupKey}
                              featureGroupName={groupData?.name || groupKey}
                              featureGroupPrice={groupData?.price || 0}
                              onRemoveFeatureGroup={handleRemoveFeatureGroup}
                              trigger={
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              }
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>

          {/* Add New Feature Group */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Add New Feature Group</h3>
              <Badge variant="outline">
                {allFeatureGroups?.filter((group: FeatureGroup) => 
                  !planFeatureGroups.includes(group.key)
                ).length || 0} available
              </Badge>
            </div>

            <AddFeatureGroupModal
              currentFeatureGroups={planFeatureGroups}
              teamId={teamId} // Pass teamId to AddFeatureGroupModal
              onAddFeatureGroup={handleAddFeatureGroup}
              trigger={
                <Button className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Add Feature Group
                </Button>
              }
            />

            {allFeatureGroups && allFeatureGroups.filter((group: FeatureGroup) => 
              !planFeatureGroups.includes(group.key)
            ).length === 0 && (
              <Card className="border-dashed border-2 border-gray-200 bg-gray-50">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-gray-500">
                    You have all available feature groups in your plan!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Summary */}
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-blue-900">Plan Summary</h4>
                <p className="text-sm text-blue-700 mt-1">
                  {planFeatureGroups.length} feature groups • 
                  ${planFeatureGroups.reduce((total, groupKey) => {
                    const groupData = getGroupData(groupKey)
                    return total + (groupData?.price || 0)
                  }, 0).toLocaleString()}/month
                </p>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                Your Plan
              </Badge>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 