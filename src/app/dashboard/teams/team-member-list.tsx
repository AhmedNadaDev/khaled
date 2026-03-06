import React from "react";
import { Button } from "@/components/ui/button";
import { Users, Trash2, ShieldCheck } from "lucide-react";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";

interface TeamMemberListProps {
  team: any;
  refetch: () => void;
}

// Ambil daftar permission dari backend
const usePermissionKeys = () => {
  const { data, isLoading } = api.management_team.getPermissionKeys.useQuery({});
  return { permissions: data || [], isLoading };
};

function SetPermissionModal({ open, onClose, member, teamId, currentPermissions, refetch }) {
  const queryClient = useQueryClient();
  const { data: permissions, isLoading } = api.management_team.getPermissionKeys.useQuery({ role: member.role });

  // console.log('🔍 SetPermissionModal - Member:', member);
  // console.log('🔍 SetPermissionModal - Team ID:', teamId);
  // console.log('🔍 SetPermissionModal - Current Permissions:', currentPermissions);
  // console.log('🔍 SetPermissionModal - Available Permissions:', permissions);
  const updatePermission = api.management_team.updateMemberPermission.useMutation({
    onSuccess: () => {
      toast.success("Permissions updated successfully!", {
        description: `Permissions for ${member.name} updated successfully.`,
      });

      // Invalidate semua cache yang terkait
      queryClient.invalidateQueries({
        queryKey: ["management_team", "getTeamDetail"]
      });
      queryClient.invalidateQueries({
        queryKey: ["management_team", "getPermissionKeys"]
      });
    },
    onError: (error) => {
      toast.error("Failed to update permissions", {
        description: error.message || "Something went wrong while updating permissions.",
      });
    },
  });
  const [permissionState, setPermissionState] = React.useState<Record<string, boolean>>({});
  // Grouping permission by group
  const groupedPermissions = useMemo(() => {
    if (!permissions) return {};
    const groups: Record<string, typeof permissions> = {};
    for (const perm of permissions) {
      if (!groups[perm.group]) groups[perm.group] = [];
      groups[perm.group].push(perm);
    }
    return groups;
  }, [permissions]);

  React.useEffect(() => {
    if (permissions && open) {
      // console.log('🔍 SetPermissionModal useEffect - permissions:', permissions);
      // console.log('🔍 SetPermissionModal useEffect - currentPermissions:', currentPermissions);

      const state: Record<string, boolean> = {};
      for (const perm of permissions) {
        const granted = currentPermissions[perm.key] || false;
        state[perm.key] = granted;
        // console.log(`🔍 SetPermissionModal - Setting ${perm.key}: ${granted}`);
      }

      // console.log('🔍 SetPermissionModal - Final state:', state);
      setPermissionState(state);
    }
  }, [permissions, open, currentPermissions]);

  // Check All logic
  const allKeys = permissions ? permissions.map(p => p.key) : [];
  const isAllChecked = allKeys.length > 0 && allKeys.every(k => permissionState[k]);
  const handleCheckAll = (checked: boolean) => {
    const newState = { ...permissionState };
    for (const k of allKeys) newState[k] = checked;
    setPermissionState(newState);
  };
  const handleCheckGroup = (group: string, checked: boolean) => {
    const newState = { ...permissionState };
    for (const perm of groupedPermissions[group]) newState[perm.key] = checked;
    setPermissionState(newState);
  };
  const isGroupChecked = (group: string) => groupedPermissions[group]?.every(perm => permissionState[perm.key]);

  const handleSave = async () => {
    try {
      await updatePermission.mutateAsync({
        teamId,
        userId: member.userId,
        permissions: permissionState,
      });

      // Cache invalidation sudah dilakukan di onSuccess
      onClose();
      refetch();
    } catch (error) {
      // Error handling is done in onError
    }
  };
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Set Permissions for {member.name}</DialogTitle>
        </DialogHeader>
        <div className="max-h-[80vh] overflow-y-auto">
          {isLoading ? (
            <div>Loading permissions...</div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* All Permission */}
              <label className="flex items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={isAllChecked}
                  onChange={e => handleCheckAll(e.target.checked)}
                />
                All Permission
              </label>
              {/* Grouped Permission */}
              {Object.keys(groupedPermissions).map(group => (
                <div key={group} className="border rounded p-2">
                  <div className="flex items-center gap-2 mb-2 font-medium">
                    <input
                      type="checkbox"
                      checked={isGroupChecked(group)}
                      onChange={e => handleCheckGroup(group, e.target.checked)}
                    />
                    {group} (Check All)
                  </div>
                  <div className="flex flex-col gap-1 pl-4">
                    {groupedPermissions[group].map(perm => (
                      <label key={perm.key} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={permissionState[perm.key] || false}
                          onChange={e => setPermissionState(prev => ({ ...prev, [perm.key]: e.target.checked }))}
                        />
                        {perm.label}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <DialogFooter className="justify-end">
          <div className="flex gap-2 w-full justify-end">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSave} disabled={updatePermission.isLoading}>
              {updatePermission.isLoading ? "Saving..." : "Save"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function TeamMemberList({ team, refetch }: TeamMemberListProps) {
  if (!team?.members) return null;
  const removeMember = api.management_team.removeMember.useMutation({
    onSuccess: () => {
      toast.success("Member removed successfully!", {
        description: "The member has been removed from the team.",
      });
    },
    onError: (error) => {
      toast.error("Failed to remove member", {
        description: error.message || "Something went wrong while removing the member.",
      });
    },
  });
  const [removingId, setRemovingId] = React.useState<string | null>(null);
  const [openPermission, setOpenPermission] = React.useState<string | null>(null);
  // State untuk permission per member
  const [permissionState, setPermissionState] = React.useState<Record<string, Record<string, boolean>>>({});
  const { permissions: PERMISSIONS, isLoading: loadingPermissions } = usePermissionKeys();

  React.useEffect(() => {
    // console.log('🔍 TeamMemberList useEffect triggered');
    // console.log('🔍 TeamMemberList - team:', team);
    // console.log('🔍 TeamMemberList - team?.members:', team?.members);
    // console.log('🔍 TeamMemberList - team?.permissions:', team?.permissions);

    // Inisialisasi state dari team.permissions
    if (team?.members && team?.permissions) {
      // console.log('🔍 TeamMemberList - Team permissions:', team.permissions);
      const state: Record<string, Record<string, boolean>> = {};
      for (const member of team.members) {
        state[member.userId] = {};
        // Ambil permissions untuk user ini dari team.permissions
        const userPermissions = team.permissions.filter((p: any) => p.userId === member.userId);
        // console.log(`🔍 TeamMemberList - Permissions for user ${member.userId}:`, userPermissions);

        for (const perm of userPermissions) {
          state[member.userId][perm.key] = perm.granted;
        }
      }
      // console.log('🔍 TeamMemberList - Final permission state:', state);
      setPermissionState(state);
    } else {
      // console.log('🔍 TeamMemberList - Missing data:', {
      //   hasMembers: !!team?.members,
      //   hasPermissions: !!team?.permissions,
      //   membersLength: team?.members?.length,
      //   permissionsLength: team?.permissions?.length
      // });
    }
  }, [team?.id, team?.members?.length, team?.permissions?.length]);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-start text-gray-500 border-b">
            <th className="py-2">Name</th>
            <th className="py-2">Email</th>
            <th className="py-2">Role</th>
            <th className="py-2 text-end whitespace-nowrap">Actions & Permission</th>
          </tr>
        </thead>
        <tbody>
          {team.members.map((member: any) => (
            <tr key={member.userId} className="border-b last:border-0">
              <td className="py-2 font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-500" /> {member.name}
              </td>
              <td className="py-2">{member.email}</td>
              <td className="py-2 capitalize">{member.role.toLowerCase()}</td>
              <td className="py-2 text-end whitespace-nowrap">
                <div className="flex flex-row gap-2 justify-end">
                  {member.role !== "OWNER" && (
                    <>
                      <Button size="sm" variant="ghost" title="Remove member"
                        onClick={async () => {
                          setRemovingId(member.userId);
                          try {
                            await removeMember.mutateAsync({ teamId: team.id, userId: member.userId });
                            refetch();
                          } catch (error) {
                            // Error handling is done in onError
                          } finally {
                            setRemovingId(null);
                          }
                        }}
                        disabled={removingId === member.userId && removeMember.isLoading}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => setOpenPermission(member.userId)} title="Set Permission">
                        <ShieldCheck className="h-4 w-4 text-blue-600" />
                      </Button>
                    </>
                  )}
                </div>
                {openPermission === member.userId && (
                  <SetPermissionModal
                    open={true}
                    onClose={() => setOpenPermission(null)}
                    member={member}
                    teamId={team.id}
                    currentPermissions={(() => {
                      const perms = permissionState[member.userId] || {};
                      // console.log(`🔍 Sending permissions for ${member.userId}:`, perms);
                      return perms;
                    })()}
                    refetch={refetch}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}