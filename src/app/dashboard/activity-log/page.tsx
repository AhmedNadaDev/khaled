"use client";
import { useState } from "react";
import { api } from "@/trpc/react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

export default function ActivityLogPage() {
  const { data: teams, isLoading } = api.management_team.getTeams.useQuery();
  const [teamId, setTeamId] = useState("");
  const [userId, setUserId] = useState("all");
  const [action, setAction] = useState("all");
  const teamList = teams ?? [];
  const activeTeamId = teamId || (teamList.length > 0 ? teamList[0].id : "");
  return (
    <div className="max-w mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Activity Log</h1>
        <p className="text-gray-500">All important actions in your team are recorded here for transparency and security.</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          {/* Filter bar sebaris, pakai Select modern dan label kecil */}
          <div className="flex flex-wrap items-end gap-4 mb-6">
            {teamList.length > 1 && (
              <div className="flex flex-col min-w-[180px]">
                <label className="text-xs text-muted-foreground mb-1">Team</label>
                <Select value={activeTeamId} onValueChange={setTeamId}>
                  <SelectTrigger className="min-w-[160px]">
                    <SelectValue placeholder="Select Team" />
                  </SelectTrigger>
                  <SelectContent>
                    {teamList.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            )}
            <ActivityLogFilter
              activeTeamId={activeTeamId}
              userId={userId}
              setUserId={setUserId}
              action={action}
              setAction={setAction}
              nativeSelect={false}
            />
          </div>
          {activeTeamId && <ActivityLog teamId={activeTeamId} userId={userId} action={action} />}
        </CardContent>
      </Card>
    </div>
  );
}

function ActivityLog({ teamId, userId, action }: { teamId: string, userId: string, action: string }) {
  const { data: logs, isLoading } = api.management_team.getAuditLogs.useQuery({
    teamId,
    userId: userId === "all" ? undefined : userId,
    action: action === "all" ? undefined : action,
  });
  // Ambil daftar user unik dan action unik dari log
  const users = logs ? Array.from(new Set(logs.map(l => l.userId))).map(uid => {
    const u = logs.find(l => l.userId === uid);
    return { id: uid, name: u?.user?.name ?? u?.userId };
  }) : [];
  const actions = logs ? Array.from(new Set(logs.map(l => l.action))) : [];
  return (
    <div className="">
      <div className="flex flex-col gap-4">
        {isLoading ? (
          <div className="text-gray-400 text-center py-8">Loading...</div>
        ) : logs && logs.length > 0 ? logs.map(log => (
          <div key={log.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm p-4 flex flex-col md:flex-row md:items-center gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs text-gray-500 whitespace-nowrap">{new Date(log.createdAt).toLocaleString()}</span>
                <span className="font-medium text-blue-700 dark:text-blue-300">{log.user?.name ?? log.userId}</span>
                <span className="text-xs font-semibold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 rounded px-2 py-0.5">{log.action}</span>
              </div>
              <div className="text-sm text-gray-700 dark:text-gray-200">{log.description}</div>
            </div>
          </div>
        )) : (
          <div className="text-gray-400 text-center py-8">No activity found.</div>
        )}
      </div>
    </div>
  );
}

function ActivityLogFilter({
  activeTeamId,
  userId,
  setUserId,
  action,
  setAction,
  nativeSelect = false,
}: {
  activeTeamId: string,
  userId: string,
  setUserId: (v: string) => void,
  action: string,
  setAction: (v: string) => void,
  nativeSelect?: boolean,
}) {
  const { data: logs } = api.management_team.getAuditLogs.useQuery({
    teamId: activeTeamId,
  });
  const users = logs ? Array.from(new Set(logs.map(l => l.userId))).map(uid => {
    const u = logs.find(l => l.userId === uid);
    return { id: uid, name: u?.user?.name ?? u?.userId };
  }) : [];
  const actions = logs ? Array.from(new Set(logs.map(l => l.action))) : [];
  if (nativeSelect) {
    // fallback lama, tidak dipakai
    return null;
  }
  // Modern Select
  return (
    <>
      <div className="flex flex-col min-w-[180px]">
        <label className="text-xs text-muted-foreground mb-1">User</label>
        <Select value={userId} onValueChange={setUserId}>
          <SelectTrigger className="min-w-[160px]">
            <SelectValue placeholder="All Users" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Users</SelectItem>
            {users.map(u => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col min-w-[180px]">
        <label className="text-xs text-muted-foreground mb-1">Action</label>
        <Select value={action} onValueChange={setAction}>
          <SelectTrigger className="min-w-[160px]">
            <SelectValue placeholder="All Actions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            {actions.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
    </>
  );
} 