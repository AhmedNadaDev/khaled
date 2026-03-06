'use client'

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/trpc/react";
import { Shield, UserCheck } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const AdminPermissionTypeLabels = {
  DASHBOARD_VIEW: "Dashboard View",
  BRAND_MANAGEMENT: "Brand Management",
  USER_ANALYTICS: "User Analytics",
  TECHNOLOGY_CONTROL: "Technology Control",
  TECHNOLOGY_MANAGEMENT: "Technology Management",
  BILLING_REVENUE: "Billing & Revenue",
  API_MANAGEMENT: "API Management",
  SYSTEM_LOGS: "System Logs",
  SECURITY_CENTER: "Security Center",
  PLATFORM_SETTINGS: "Platform Settings",
  SUPPORT_CENTER: "Support Center",
  USER_MANAGEMENT: "User Management"
};

const UserPermissionTypeLabels = {
  VIEW_PRODUCTS: "View Products",
  EDIT_PRODUCTS: "Edit Products",
  VIEW_BILLING: "View Billing",
  EDIT_BILLING: "Edit Billing",
  VIEW_TEAM: "View Team",
  EDIT_TEAM: "Edit Team",
  VIEW_ANALYTICS: "View Analytics",
  EDIT_ANALYTICS: "Edit Analytics",
  VIEW_SETTINGS: "View Settings",
  EDIT_SETTINGS: "Edit Settings"
};

interface PermissionModalProps {
  open: boolean;
  onClose: () => void;
  selectedUser: any;
}

export default function PermissionModal({ open, onClose, selectedUser }: PermissionModalProps) {
  const queryClient = useQueryClient();
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const [isSavingAdmin, setIsSavingAdmin] = useState(false);
  const [isSavingUser, setIsSavingUser] = useState(false);
  
  // Get all teams for user permissions
  const { data: teams } = api.admin.getAllTeams.useQuery();
  
  // Get teams for specific user (only teams they own/are members of)
  const { data: userTeams, isLoading: loadingUserTeams } = api.admin.getUserTeams.useQuery(
    { userId: selectedUser?.id || "" },
    { enabled: !!selectedUser?.id && selectedUser?.role === "BRAND_MANAGER" }
  );
  
  // Auto-select team with smallest ID for BRAND_MANAGER users when teams data is available
  useEffect(() => {
    if (selectedUser?.role === "BRAND_MANAGER" && userTeams && Array.isArray(userTeams) && userTeams.length > 0 && !selectedTeam) {
      // Sort teams by ID and select the one with smallest ID
      const sortedTeams = [...userTeams].sort((a, b) => a.id.localeCompare(b.id));
      setSelectedTeam(sortedTeams[0].id);
    }
  }, [selectedUser?.role, selectedTeam, userTeams]);
  
  // State untuk admin permissions
  const [adminPermissions, setAdminPermissions] = useState<Record<string, boolean>>({});
  
  // State untuk user permissions
  const [userPermissions, setUserPermissions] = useState<Record<string, boolean>>({});

  // Get user's current admin permissions
  const { data: currentAdminPermissions, isLoading: loadingAdminPermissions, refetch: refetchAdminPermissions } = api.admin.getUserAdminPermissions.useQuery(
    { userId: selectedUser?.id || "" },
    { enabled: !!selectedUser?.id && selectedUser?.role === "ADMIN" }
  );

  // Get user's current user permissions
  const { data: currentUserPermissions, isLoading: loadingUserPermissions, refetch: refetchUserPermissions } = api.admin.getSpecificUserPermissions.useQuery(
    { userId: selectedUser?.id || "", teamId: selectedTeam },
    { enabled: !!selectedUser?.id && !!selectedTeam && selectedUser?.role === "BRAND_MANAGER" && userTeams && userTeams.length > 0 }
  );

  // Mutations
  const grantAdminPermissionMutation = api.admin.grantAdminPermission.useMutation();
  const revokeAdminPermissionMutation = api.admin.revokeAdminPermission.useMutation();
  const grantUserPermissionMutation = api.admin.grantUserPermission.useMutation();
  const revokeUserPermissionMutation = api.admin.revokeUserPermission.useMutation();

  // Initialize admin permissions when data loads
  useEffect(() => {
    if (currentAdminPermissions) {
      const initialPermissions: Record<string, boolean> = {};
      Object.keys(AdminPermissionTypeLabels).forEach(permissionType => {
        const existingPermission = currentAdminPermissions.find(p => p.permissionType === permissionType);
        initialPermissions[permissionType] = existingPermission?.granted || false;
      });
      setAdminPermissions(initialPermissions);
    }
  }, [currentAdminPermissions]);

  // Initialize user permissions when data loads
  useEffect(() => {
    if (currentUserPermissions) {
      const initialPermissions: Record<string, boolean> = {};
      Object.keys(UserPermissionTypeLabels).forEach(permissionType => {
        const existingPermission = currentUserPermissions.find(p => p.permissionType === permissionType);
        initialPermissions[permissionType] = existingPermission?.granted || false;
      });
      setUserPermissions(initialPermissions);
    }
  }, [currentUserPermissions]);

  const handleAdminPermissionChange = (permissionType: string, granted: boolean) => {
    setAdminPermissions(prev => ({ ...prev, [permissionType]: granted }));
  };

  const handleUserPermissionChange = (permissionType: string, granted: boolean) => {
    setUserPermissions(prev => ({ ...prev, [permissionType]: granted }));
  };

  const handleSaveAdminPermissions = async () => {
    if (!selectedUser?.id) return;

    setIsSavingAdmin(true);
    let loadingToastId: string | undefined;
    
    try {
      // Show loading toast and store its ID
      loadingToastId = toast.loading("Updating admin permissions...");

      // Process each permission individually to avoid Promise.all issues
      for (const [permissionType, granted] of Object.entries(adminPermissions)) {
        if (granted) {
          await grantAdminPermissionMutation.mutateAsync({
            userId: selectedUser.id,
            permissionType: permissionType as any
          });
        } else {
          await revokeAdminPermissionMutation.mutateAsync({
            userId: selectedUser.id,
            permissionType: permissionType as any
          });
        }
      }
      
      // Dismiss loading toast before showing success toast
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }
      toast.success("Admin permissions updated successfully");
      
      // Refetch admin permissions to update the UI
      await refetchAdminPermissions();
      // Invalidate queries to update sidebar
      await queryClient.invalidateQueries({ queryKey: ["admin", "getUserAdminPermissions"] });
      // Close modal after successful update
      onClose();
    } catch (error: any) {
      console.error("Error updating admin permissions:", error);
      // Dismiss loading toast before showing error toast
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }
      
      // Show more specific error message
      const errorMessage = error?.message || "Failed to update admin permissions";
      toast.error(errorMessage);
    } finally {
      setIsSavingAdmin(false);
    }
  };

  const handleSaveUserPermissions = async () => {
    if (!selectedUser?.id || !selectedTeam) return;

    setIsSavingUser(true);
    let loadingToastId: string | undefined;
    
    try {
      // Show loading toast and store its ID
      loadingToastId = toast.loading("Updating user permissions...");

      // Process each permission individually to avoid Promise.all issues
      for (const [permissionType, granted] of Object.entries(userPermissions)) {
        if (granted) {
          await grantUserPermissionMutation.mutateAsync({
            userId: selectedUser.id,
            teamId: selectedTeam,
            permissionType: permissionType as any
          });
        } else {
          await revokeUserPermissionMutation.mutateAsync({
            userId: selectedUser.id,
            teamId: selectedTeam,
            permissionType: permissionType as any
          });
        }
      }
      
      // Dismiss loading toast before showing success toast
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }
      toast.success("User permissions updated successfully");
      
      // Refetch user permissions to update the UI
      await refetchUserPermissions();
      // Invalidate queries to update sidebar
      await queryClient.invalidateQueries({ queryKey: ["admin", "getUserAdminPermissions"] });
      // Close modal after successful update
      onClose();
    } catch (error: any) {
      console.error("Error updating user permissions:", error);
      // Dismiss loading toast before showing error toast
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }
      
      // Show more specific error message
      const errorMessage = error?.message || "Failed to update user permissions";
      toast.error(errorMessage);
    } finally {
      setIsSavingUser(false);
    }
  };

  if (!selectedUser) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Manage {selectedUser.role === "ADMIN" ? "Admin" : "User"} Permissions - {selectedUser.name}
          </DialogTitle>
          <DialogDescription>
            Configure {selectedUser.role === "ADMIN" ? "admin" : "user"} permissions for {selectedUser.email} ({selectedUser.role})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Show admin permissions only for ADMIN users */}
          {selectedUser?.role === "ADMIN" ? (
            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="text-base font-medium">Admin Permissions</Label>
                {loadingAdminPermissions ? (
                  <div className="text-center py-4">Loading permissions...</div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(AdminPermissionTypeLabels).map(([permissionType, label]) => (
                      <div key={permissionType} className="flex items-center space-x-2">
                        <Checkbox
                          id={`admin-${permissionType}`}
                          checked={adminPermissions[permissionType] || false}
                          onCheckedChange={(checked) => 
                            handleAdminPermissionChange(permissionType, checked as boolean)
                          }
                        />
                        <Label htmlFor={`admin-${permissionType}`} className="text-sm">
                          {label}
                        </Label>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onClose} disabled={isSavingAdmin}>
                  Cancel
                </Button>
                <Button onClick={handleSaveAdminPermissions} disabled={loadingAdminPermissions || isSavingAdmin}>
                  <UserCheck className="h-4 w-4 mr-2" />
                  {isSavingAdmin ? "Saving..." : "Save Admin Permissions"}
                </Button>
              </div>
            </div>
          ) : (
            // For BRAND_MANAGER users, show only user permissions
            <div className="space-y-4">
              {loadingUserTeams ? (
                <div className="text-center py-8">
                  <div className="text-muted-foreground">
                    <p>Loading user teams...</p>
                  </div>
                </div>
              ) : userTeams && Array.isArray(userTeams) && userTeams.length > 0 ? (
                <>
                  <div>
                    <Label>Select Team</Label>
                    <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a team" />
                      </SelectTrigger>
                      <SelectContent>
                        {userTeams.map((team) => (
                          <SelectItem key={team.id} value={team.id}>
                            {team.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedTeam && (
                    <div className="space-y-3">
                      <Label className="text-base font-medium">User Permissions for Team</Label>
                      {loadingUserPermissions ? (
                        <div className="text-center py-4">Loading permissions...</div>
                      ) : (
                        <div className="grid grid-cols-2 gap-3">
                          {Object.entries(UserPermissionTypeLabels).map(([permissionType, label]) => (
                            <div key={permissionType} className="flex items-center space-x-2">
                              <Checkbox
                                id={`user-${permissionType}`}
                                checked={userPermissions[permissionType] || false}
                                onCheckedChange={(checked) => 
                                  handleUserPermissionChange(permissionType, checked as boolean)
                                }
                              />
                              <Label htmlFor={`user-${permissionType}`} className="text-sm">
                                {label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose} disabled={isSavingUser}>
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSaveUserPermissions} 
                      disabled={loadingUserPermissions || !selectedTeam || isSavingUser}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      {isSavingUser ? "Saving..." : "Save User Permissions"}
                    </Button>
                  </div>
                </>
              ) : (
                // User tidak punya team
                <div className="text-center py-8">
                  <div className="text-muted-foreground mb-4">
                    <Shield className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-lg font-medium">User Belum Memiliki Team</p>
                    <p className="text-sm">
                      User ini belum tergabung dalam team manapun. 
                      <br />
                      User permissions hanya dapat dikonfigurasi setelah user bergabung dengan team.
                    </p>
                  </div>
                  <Button variant="outline" onClick={onClose}>
                    Close
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
