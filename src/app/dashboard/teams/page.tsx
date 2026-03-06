"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Plus, Trash2, Pencil, Info } from "lucide-react";
import { api } from "@/trpc/react";
import { TeamModal } from "./team-modal";
import { ConfirmModal } from "./confirm-modal";
import { TeamSettingsModal } from "./team-settings-modal";
import { useActiveTeam } from "@/hooks/use-active-team";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

// Team Card Skeleton Component
function TeamCardSkeleton() {
  return (
    <Card className="flex items-center border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-3 gap-4 shadow-sm w-full">
      <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg h-12 w-12 mr-2">
        <Skeleton className="h-6 w-6 rounded" />
      </div>
      <div className="flex-1 min-w-0 space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-8 w-48" />
      </div>
      <div className="flex flex-col gap-2 items-end ml-2">
        <Skeleton className="h-8 w-8 rounded" />
        <Skeleton className="h-8 w-8 rounded" />
      </div>
    </Card>
  );
}

// No Teams Found Component
function NoTeamsFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
        <Users className="h-12 w-12 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
        No teams found
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md">
        You haven't created any teams yet. Teams help you organize your work and collaborate with others.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          className="flex items-center gap-2"
          onClick={() => document.querySelector('[data-create-team]')?.click()}
        >
          <Plus className="h-4 w-4" />
          Create Your First Team
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          Learn About Teams
        </Button>
      </div>
    </div>
  );
}

function ActivityLog({ teamId }) {
  const [userId, setUserId] = useState("");
  const [action, setAction] = useState("");
  const { data: logs, isLoading } = api.management_team.getAuditLogs.useQuery({ teamId, userId: userId || undefined, action: action || undefined });
  // Ambil daftar user unik dan action unik dari log
  const users = logs ? Array.from(new Set(logs.map(l => l.userId))).map(uid => {
    const u = logs.find(l => l.userId === uid);
    return { id: uid, name: u?.user?.name || u?.userId };
  }) : [];
  const actions = logs ? Array.from(new Set(logs.map(l => l.action))) : [];
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4">Activity Log</h2>
      <div className="flex gap-4 mb-4">
        <select className="border rounded px-2 py-1" value={userId} onChange={e => setUserId(e.target.value)}>
          <option value="">All Users</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <select className="border rounded px-2 py-1" value={action} onChange={e => setAction(e.target.value)}>
          <option value="">All Actions</option>
          {actions.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-start text-gray-500 border-b">
              <th className="py-2">Time</th>
              <th className="py-2">User</th>
              <th className="py-2">Action</th>
              <th className="py-2">Description</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={4}>Loading...</td></tr>
            ) : logs && logs.length > 0 ? logs.map(log => (
              <tr key={log.id} className="border-b last:border-0">
                <td className="py-2 whitespace-nowrap">{new Date(log.createdAt).toLocaleString()}</td>
                <td className="py-2">{log.user?.name || log.userId}</td>
                <td className="py-2">{log.action}</td>
                <td className="py-2">{log.description}</td>
              </tr>
            )) : (
              <tr><td colSpan={4} className="text-gray-400">No activity found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function TeamsPage() {
  const { activeTeam } = useActiveTeam(); // Get active team
  const { data: teams, isLoading, isError, refetch } = api.management_team.getTeams.useQuery();
  const createTeam = api.management_team.createTeam.useMutation({
    onSuccess: () => {
      setOpenCreate(false);
      refetch();
      toast.success("Team created successfully!", {
        description: "Your new team has been created and is ready to use.",
      });
    },
    onError: (error) => {
      toast.error("Failed to create team", {
        description: error.message || "Something went wrong while creating the team.",
      });
    },
  });
  const deleteTeam = api.management_team.deleteTeam.useMutation({
    onSuccess: () => {
      toast.success("Team deleted successfully!", {
        description: "The team and all its data have been permanently removed.",
      });
    },
    onError: (error) => {
      toast.error("Failed to delete team", {
        description: error.message || "Something went wrong while deleting the team.",
      });
    },
  });

  const updateTeam = api.management_team.updateTeam.useMutation({
    onSuccess: () => {
      toast.success("Team updated successfully!", {
        description: "Team information has been updated.",
      });
    },
    onError: (error) => {
      toast.error("Failed to update team", {
        description: error.message || "Something went wrong while updating the team.",
      });
    },
  });

  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<string | null>(null);
  const [openDelete, setOpenDelete] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [openSettings, setOpenSettings] = useState<string | null>(null);

  const handleDeleteTeam = async () => {
    if (!openDelete) return;
    try {
      await deleteTeam.mutateAsync({ teamId: openDelete });
      setOpenDelete(null);
      refetch();
    } catch (error) {
      // Error handling is done in onError
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teams</h1>
          <p className="text-muted-foreground mt-2">Manage your teams, members, and permissions</p>
        </div>
        <Button
          variant="default"
          className="flex items-center gap-2"
          onClick={() => setOpenCreate(true)}
          data-create-team
        >
          <Plus className="h-4 w-4" /> New Team
        </Button>
      </div>

      {/* Active Team Info */}
      {activeTeam && (
        <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3">
            <Info className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm text-blue-900 dark:text-blue-100">
                Currently viewing data for: <strong>{activeTeam.name}</strong>
              </p>
              <div className="text-xs text-blue-700 dark:text-blue-300">
                Your role: <Badge variant="outline" className="ml-1">{activeTeam.role}</Badge>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6">
        {isLoading && (
          <div className="space-y-4">
            <TeamCardSkeleton />
            <TeamCardSkeleton />
            <TeamCardSkeleton />
          </div>
        )}
        {isError && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Failed to load teams
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              There was an error loading your teams. Please try again.
            </p>
            <Button variant="outline" onClick={() => refetch()}>
              Try Again
            </Button>
          </div>
        )}
        {!isLoading && !isError && teams && teams.length === 0 && (
          <NoTeamsFound />
        )}
        {!isLoading && !isError && teams && teams.length > 0 && (
          <div className="grid gap-4 grid-cols-1">
            {[...teams]
              .sort((a, b) => {
                if (a.createdAt && b.createdAt) {
                  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                }
                return (b.id).localeCompare(a.id);
              })
              .map((team: any) => (
                <Card key={team.id} className={`flex items-center border rounded-lg px-4 py-3 gap-4 shadow-sm w-full transition-all ${
                  activeTeam?.id === team.id
                    ? 'border-blue-300 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-800'
                }`}>
                  <div className="flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 rounded-lg h-12 w-12 mr-2">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="font-semibold text-base truncate">{team.name}</div>
                      {activeTeam?.id === team.id && (
                        <Badge variant="default" className="text-xs">Active</Badge>
                      )}
                      <Badge variant="outline" className="text-xs">{team.role}</Badge>
                    </div>
                    <div className="text-sm text-gray-500 truncate">{team.description || <span className="italic text-gray-400">No description</span>}</div>
                    <div className="text-xs text-gray-400 mt-1">{team.membersCount} members</div>
                    <div className="mt-3">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="rounded-md px-4 py-2 flex items-center gap-2 shadow-sm hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                        onClick={() => setOpenSettings(team.id)}
                      >
                        <Users className="h-4 w-4 text-blue-600" />
                        Manage Members & Permissions
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 items-end ml-2">
                    <Button size="icon" variant="ghost" onClick={() => { setOpenEdit(team.id); setEditData({ name: team.name, description: team.description }); }} title="Edit team">
                      <Pencil className="h-4 w-4 text-blue-500" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => setOpenDelete(team.id)} title="Delete team">
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </Card>
              ))}
          </div>
        )}
      </div>

      {/* Activity Log untuk active team */}
      {activeTeam && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6">
          <ActivityLog teamId={activeTeam.id} />
        </div>
      )}

      {/* Modal Create Team */}
      <TeamModal
        open={openCreate}
        onOpenChange={setOpenCreate}
        onSubmit={(data) => createTeam.mutate(data)}
        loading={createTeam.isLoading}
        title="Create New Team"
      />
      {/* Modal Edit Team (hanya untuk edit nama/deskripsi) */}
      <TeamModal
        open={!!openEdit}
        onOpenChange={() => { setOpenEdit(null); setEditData(null); }}
        onSubmit={async (data) => {
          if (!openEdit) return;
          try {
            await updateTeam.mutateAsync({ teamId: openEdit, ...data });
            setOpenEdit(null);
            setEditData(null);
            refetch();
          } catch (error) {
            // Error handling is done in onError
          }
        }}
        loading={updateTeam.isPending}
        title="Edit Team"
        defaultValues={editData}
      />
      {/* Modal Delete Team (implementasi deleteTeam API jika sudah ada) */}
      <ConfirmModal
        open={!!openDelete}
        onOpenChange={() => setOpenDelete(null)}
        onConfirm={handleDeleteTeam}
        loading={deleteTeam.isLoading}
        title="Delete Team"
        description="If you delete this team, all invited members will also lose access to the team and all related data will be deleted. Are you sure you want to continue?"
      />
      {/* Modal Team Settings (member management) */}
      <TeamSettingsModal
        open={!!openSettings}
        onOpenChange={() => setOpenSettings(null)}
        teamId={openSettings}
        onTeamUpdated={refetch}
      />
    </div>
  );
}